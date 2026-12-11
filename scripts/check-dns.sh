#!/usr/bin/env bash
# End-to-end health check for every mapped host: DNS resolution through public
# resolvers, certificate state, and the live HTTP response.
#
# A record existing at the registrar is not the same as it resolving, so apex
# hosts are checked for their A records and www hosts are followed through the
# CNAME to a final address.
#
#   ./scripts/check-dns.sh

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud
command -v dig >/dev/null || die "dig is required (package: bind-tools / dnsutils)."

RESOLVERS=(1.1.1.1 8.8.8.8 9.9.9.9)
FAIL=0

say "DNS resolution"
for host in ${MAPPED_HOSTS}; do
    ok=true detail=""
    for r in "${RESOLVERS[@]}"; do
        # A resolver that times out must count as a failed lookup, not end the run.
        answer="$(dig +short "${host}" @"${r}" 2>/dev/null | tr '\n' ' ' || true)"
        # A final A record must appear, whether reached directly or via CNAME.
        if ! grep -qE '([0-9]{1,3}\.){3}[0-9]{1,3}' <<<"${answer}"; then
            ok=false; detail="${r} -> ${answer:-no answer}"
        fi
    done
    if [[ "${ok}" == true ]]; then
        chain="$(dig +short "${host}" @1.1.1.1 2>/dev/null | tr '\n' ' ' || true)"
        printf '    \033[32mok\033[0m   %-20s %s\n' "${host}" "${chain}"
    else
        printf '    \033[31mFAIL\033[0m %-20s %s\n' "${host}" "${detail}"
        FAIL=$((FAIL + 1))
    fi
done

say "Certificates"
gc beta run domain-mappings list --region="${REGION}" --format=json 2>/dev/null \
| jq -r '.[] | "    \(.metadata.name)\t\(.status.conditions[0].status)\t\(.status.conditions[0].message // "ready")"' \
| column -t -s $'\t' \
|| warn "Could not list domain mappings."

say "HTTP"
for host in ${MAPPED_HOSTS}; do
    code="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 10 "https://${host}/" 2>/dev/null || true)"
    # pipefail would abort the whole run on a host whose certificate is pending.
    loc="$(curl -sSI --max-time 10 "https://${host}/" 2>/dev/null | awk 'tolower($1)=="location:"{print $2}' | tr -d '\r' || true)"
    if [[ "${host}" == "${CANONICAL_HOST}" ]]; then
        expect="200"
    else
        expect="301"
    fi
    if [[ "${code}" == "${expect}" ]]; then
        printf '    \033[32mok\033[0m   %-20s %s %s\n' "${host}" "${code}" "${loc}"
    else
        printf '    \033[33m??\033[0m   %-20s %s (want %s) %s\n' "${host}" "${code}" "${expect}" "${loc}"
    fi
done

say "Summary"
if (( FAIL )); then
    warn "${FAIL} host(s) not resolving."
    exit 1
fi
info "All ${MAPPED_HOSTS// /, } resolve."
info "HTTP 000/--- means the certificate is not issued yet; that can take up to ~24h."
