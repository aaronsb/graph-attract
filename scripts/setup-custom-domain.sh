#!/usr/bin/env bash
# Map every graph-attract hostname to the Cloud Run service and print the DNS records
# to enter at Porkbun.
#
# Prerequisite: each apex domain must be verified once at
#   https://search.google.com/search-console  (or https://www.google.com/webmasters/verification)
# under the same account running gcloud. Verifying the apex covers its www host.
#
# Usage: ./scripts/setup-custom-domain.sh [--dns-only]

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud

DNS_ONLY=false
[[ "${1:-}" == "--dns-only" ]] && DNS_ONLY=true

# Domain mappings live in the beta surface and are region-limited; us-central1 is supported.
map_domain() {
    local host="$1"
    if gc beta run domain-mappings describe --domain="${host}" --region="${REGION}" >/dev/null 2>&1; then
        info "${host} already mapped."
        return
    fi
    info "Mapping ${host}..."
    if ! gc beta run domain-mappings create \
            --service="${SERVICE_NAME}" \
            --domain="${host}" \
            --region="${REGION}" \
            --quiet 2>&1 | sed 's/^/      /'; then
        warn "${host} failed to map. The usual cause is an unverified domain."
        warn "Verify it at https://search.google.com/search-console then re-run."
    fi
}

print_records() {
    local host="$1"
    echo
    printf '  \033[1m%s\033[0m\n' "${host}"
    # gcloud's table formatter flattens the repeated field into one row, so the
    # records are rendered from JSON instead.
    gc beta run domain-mappings describe --domain="${host}" --region="${REGION}" \
        --format=json 2>/dev/null \
        | jq -r '.status.resourceRecords[]? | "      \(.type)\t\(.name // "@")\t\(.rrdata)"' \
        | column -t -s $'\t' \
        || warn "      no records yet"
}

if [[ "${DNS_ONLY}" == false ]]; then
    say "Mapping ${MAPPED_HOSTS// /, } to ${SERVICE_NAME}"
    service_url >/dev/null || die "Service ${SERVICE_NAME} not found in ${REGION}. Deploy first."
    for host in ${MAPPED_HOSTS}; do
        map_domain "${host}"
    done
fi

say "DNS records to add at Porkbun"
info "Apex hosts take four A records (and four AAAA if you want IPv6)."
info "www hosts take a single CNAME to ghs.googlehosted.com."
info "At Porkbun, leave the apex record's host field blank; use 'www' for the www record."
for host in ${MAPPED_HOSTS}; do
    print_records "${host}"
done

say "After DNS propagates"
info "Google provisions managed certificates automatically; allow up to ~24h."
info "Check status: gcloud beta run domain-mappings list --region=${REGION} --project=${PROJECT_ID}"
info "Then verify:  curl -sSI https://${CANONICAL_HOST}/"
info "              curl -sSI https://www.graph-attract.io/   # expect 301 to ${CANONICAL_HOST}"
