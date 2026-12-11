#!/usr/bin/env bash
# Read the DNS records Cloud Run wants for each mapped host, then write them to
# Porkbun. Records come from the live domain mappings, so no IP is hardcoded here.
#
#   ./scripts/sync-dns.sh            show what would change
#   ./scripts/sync-dns.sh --apply    write it
#
# Preserved untouched: MX, TXT (SPF, acme-challenge), NS. Only the record types
# Cloud Run asks for are replaced, plus the parking ALIAS that would conflict
# with an apex A record.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
# shellcheck disable=SC1091
source "$(dirname "${BASH_SOURCE[0]}")/porkbun.sh"

need_gcloud
command -v jq >/dev/null || die "jq is required."
load_porkbun_creds

[[ "${1:-}" == "--apply" ]] && APPLY=true

apex_of()  { awk -F. '{print $(NF-1)"."$NF}' <<<"$1"; }
sub_of()   { local h="$1" a; a="$(apex_of "$1")"; [[ "$h" == "$a" ]] && echo "@" || echo "${h%".$a"}"; }

say "Reading desired records from Cloud Run domain mappings"

CHANGED=0
for host in ${MAPPED_HOSTS}; do
    domain="$(apex_of "${host}")"
    name="$(sub_of "${host}")"

    mapping="$(gc beta run domain-mappings describe --domain="${host}" --region="${REGION}" \
                  --format=json 2>/dev/null)" || {
        warn "${host}: no domain mapping yet, skipping. Run setup-custom-domain.sh first."
        continue
    }

    # Cloud Run returns one resourceRecord per value: several A/AAAA for an apex,
    # a single CNAME for a subdomain.
    types="$(jq -r '[.status.resourceRecords[]?.type] | unique[]' <<<"${mapping}")"
    [[ -n "${types}" ]] || { warn "${host}: mapping has no resource records yet."; continue; }

    for type in ${types}; do
        mapfile -t values < <(jq -r --arg t "${type}" \
            '.status.resourceRecords[] | select(.type==$t) | .rrdata' <<<"${mapping}")
        (( ${#values[@]} )) || continue

        # Porkbun's parking ALIAS at the apex blocks an A record on the same name.
        if [[ "${name}" == "@" && "${type}" == "A" ]]; then
            if pb_call "dns/retrieveByNameType/${domain}/ALIAS/" 2>/dev/null \
                 | jq -e '.records | length > 0' >/dev/null 2>&1; then
                say "ALIAS ${domain} (parking record, conflicts with A)"
                info "removing"
                if [[ "${APPLY}" == true ]]; then
                    pb_call "dns/deleteByNameType/${domain}/ALIAS/" >/dev/null || true
                    info "  removed"
                else
                    warn "dry run; pass --apply to write"
                fi
            fi
        fi

        cmd_set "${domain}" "${name}" "${type}" "${values[@]}"
        CHANGED=$((CHANGED + 1))
    done
done

say "Done"
if [[ "${APPLY}" == true ]]; then
    info "${CHANGED} record set(s) written. Propagation is usually minutes at TTL ${PORKBUN_TTL}."
    info "Certificate issuance follows once Google sees the records; allow up to ~24h."
    info "Watch: gcloud beta run domain-mappings list --region=${REGION} --project=${PROJECT_ID}"
else
    info "${CHANGED} record set(s) would change. Re-run with --apply to write."
fi
