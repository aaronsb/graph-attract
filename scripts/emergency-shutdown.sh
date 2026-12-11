#!/usr/bin/env bash
# Kill switch. Takes the site offline and stops every billable Cloud Run charge.
# The image stays in Artifact Registry, so ./scripts/deploy.sh brings it back.
#
#   ./scripts/emergency-shutdown.sh          scale to zero (reversible in seconds)
#   ./scripts/emergency-shutdown.sh --delete delete the service entirely

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud

MODE="${1:-scale}"

if [[ "${MODE}" == "--delete" ]]; then
    say "Deleting Cloud Run service ${SERVICE_NAME}"
    warn "This removes the service and every domain mapping attached to it."
    warn "DNS records at Porkbun stay put and will resolve to nothing until you remap."
    confirm "Delete ${SERVICE_NAME} in ${REGION}?"
    gc run services delete "${SERVICE_NAME}" --region="${REGION}" --quiet
    say "Service deleted"
    info "Restore: ./scripts/deploy.sh && ./scripts/setup-custom-domain.sh"
else
    say "Scaling ${SERVICE_NAME} to zero instances"
    info "The service stays defined and domain mappings survive; requests get a 5xx."
    confirm "Take ${SERVICE_NAME} offline?"
    gc run services update "${SERVICE_NAME}" \
        --region="${REGION}" --min-instances=0 --max-instances=0
    say "Site is offline"
    info "Restore: gcloud run services update ${SERVICE_NAME} --region=${REGION} --project=${PROJECT_ID} --max-instances=${MAX_INSTANCES}"
fi

say "Remaining charges"
info "Artifact Registry storage only, on the order of a few cents a month."
info "Drop that too: gcloud artifacts repositories delete ${AR_REPO} --location=${REGION} --project=${PROJECT_ID}"
