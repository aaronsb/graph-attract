#!/usr/bin/env bash
# Verify domain ownership with Google, end to end, with no browser step.
#
# For each apex domain: mint a DNS_TXT token from the Site Verification API,
# write it to Porkbun, wait for it to resolve, then ask Google to verify.
# Cloud Run refuses to map a domain until this succeeds.
#
#   ./scripts/verify-domains.sh            show what would happen
#   ./scripts/verify-domains.sh --apply    do it
#   ./scripts/verify-domains.sh --apply graph-attract.io    just one
#
# Requires ADC carrying the siteverification scope:
#   gcloud auth application-default login \
#     --scopes=openid,https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/siteverification
#
# Existing TXT records on the apex are preserved; only a previous
# google-site-verification value is displaced.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
# shellcheck disable=SC1091
source "$(dirname "${BASH_SOURCE[0]}")/porkbun.sh"

command -v jq >/dev/null || die "jq is required."
command -v dig >/dev/null || die "dig is required (package: bind-tools / dnsutils)."
load_porkbun_creds

SV_API="https://www.googleapis.com/siteVerification/v1"
POLL_TRIES="${POLL_TRIES:-30}"
POLL_WAIT="${POLL_WAIT:-10}"

ARGS=()
for a in "$@"; do
    [[ "${a}" == "--apply" ]] && { APPLY=true; continue; }
    ARGS+=("${a}")
done

# Unique apex domains, either from the argument list or from MAPPED_HOSTS.
if (( ${#ARGS[@]} )); then
    DOMAINS=("${ARGS[@]}")
else
    mapfile -t DOMAINS < <(for h in ${MAPPED_HOSTS}; do awk -F. '{print $(NF-1)"."$NF}' <<<"$h"; done | sort -u)
fi

ADC_TOKEN="$(gcloud auth application-default print-access-token 2>/dev/null)" \
    || die "No ADC token. Run the application-default login shown in this script's header."

sv_call() {
    local method="$1" path="$2" body="${3:-}"
    local args=(-sS -X "${method}"
        -H "Authorization: Bearer ${ADC_TOKEN}"
        -H "Content-Type: application/json"
        -H "x-goog-user-project: ${PROJECT_ID}")
    [[ -n "${body}" ]] && args+=(-d "${body}")
    curl "${args[@]}" "${SV_API}/${path}"
}

sv_error() { jq -r '.error.message // empty' <<<"$1"; }

already_verified() {
    gcloud domains list-user-verified --format='value(id)' 2>/dev/null | grep -qx "$1"
}

FAILED=()
for domain in "${DOMAINS[@]}"; do
    say "${domain}"

    if already_verified "${domain}"; then
        info "already verified with Google; nothing to do."
        continue
    fi

    resp="$(sv_call POST token \
        "$(jq -nc --arg d "${domain}" \
            '{site:{type:"INET_DOMAIN",identifier:$d},verificationMethod:"DNS_TXT"}')")"
    if err="$(sv_error "${resp}")" && [[ -n "${err}" ]]; then
        warn "could not mint a token: ${err}"; FAILED+=("${domain}"); continue
    fi
    token="$(jq -r '.token' <<<"${resp}")"
    info "token: ${token}"

    # Keep every apex TXT record except a stale verification value.
    existing="$(pb_call "dns/retrieveByNameType/${domain}/TXT/" || true)"
    pb_check "${existing}"
    mapfile -t keep < <(jq -r \
        '.records[].content | select(startswith("google-site-verification=") | not)' <<<"${existing}")
    (( ${#keep[@]} )) && info "preserving ${#keep[@]} other TXT record(s): ${keep[*]}"

    cmd_set "${domain}" "@" TXT "${keep[@]}" "${token}"
    [[ "${APPLY}" == true ]] || continue

    info "waiting for ${domain} TXT to resolve..."
    resolved=false
    for (( i = 1; i <= POLL_TRIES; i++ )); do
        if dig +short TXT "${domain}" @1.1.1.1 2>/dev/null | tr -d '"' | grep -qF "${token#google-site-verification=}"; then
            resolved=true
            info "  visible after $(( i * POLL_WAIT ))s"
            break
        fi
        sleep "${POLL_WAIT}"
    done
    if [[ "${resolved}" != true ]]; then
        warn "TXT did not appear within $(( POLL_TRIES * POLL_WAIT ))s; re-run to retry verification."
        FAILED+=("${domain}"); continue
    fi

    resp="$(sv_call POST "webResource?verificationMethod=DNS_TXT" \
        "$(jq -nc --arg d "${domain}" '{site:{type:"INET_DOMAIN",identifier:$d}}')")"
    if err="$(sv_error "${resp}")" && [[ -n "${err}" ]]; then
        warn "verification rejected: ${err}"; FAILED+=("${domain}"); continue
    fi
    info "verified: $(jq -r '.id' <<<"${resp}")"
done

say "Summary"
if [[ "${APPLY}" != true ]]; then
    info "dry run. Re-run with --apply to write records and verify."
elif (( ${#FAILED[@]} )); then
    warn "still unverified: ${FAILED[*]}"
    exit 1
else
    info "all domains verified."
    info "Next: ./scripts/setup-custom-domain.sh"
fi
