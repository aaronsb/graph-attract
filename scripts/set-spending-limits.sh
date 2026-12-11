#!/usr/bin/env bash
# Cap the blast radius: hard instance limits on Cloud Run plus a billing budget
# with alert thresholds. A scale-to-zero static site should cost cents; this is
# insurance against a traffic spike or a misconfiguration, not routine tuning.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud
need_billing_account

# The budget is the safety net and must not depend on a deploy having happened,
# so the Cloud Run half is skipped rather than fatal when the service is absent.
say "Applying Cloud Run limits to ${SERVICE_NAME}"
if service_url >/dev/null 2>&1 && [[ -n "$(service_url)" ]]; then
    gc run services update "${SERVICE_NAME}" \
        --region="${REGION}" \
        --min-instances="${MIN_INSTANCES}" \
        --max-instances="${MAX_INSTANCES}" \
        --concurrency="${CONCURRENCY}" \
        --cpu="${CPU}" \
        --memory="${MEMORY}" \
        --timeout="${REQUEST_TIMEOUT}"
    info "max ${MAX_INSTANCES} instances x ${CONCURRENCY} concurrent requests, ${MEMORY}, ${REQUEST_TIMEOUT} timeout"
    info "min-instances=${MIN_INSTANCES}: idle costs nothing."
else
    warn "Service ${SERVICE_NAME} not deployed yet; skipping instance limits."
    warn "cloudbuild.yaml already sets them on deploy. Re-run this after ./scripts/deploy.sh."
fi

say "Creating a \$${BUDGET_AMOUNT}/month budget"
EXISTING="$(gcloud billing budgets list \
    --billing-account="${BILLING_ACCOUNT}" \
    --filter="displayName='${BUDGET_NAME}'" \
    --format='value(name)' | head -1)" \
    || die "Could not list budgets on the billing account. Check the account ID and your billing permissions."

if [[ -n "${EXISTING}" ]]; then
    info "Budget already exists; updating amount to \$${BUDGET_AMOUNT}."
    gcloud billing budgets update "${EXISTING}" \
        --billing-account="${BILLING_ACCOUNT}" \
        --budget-amount="${BUDGET_AMOUNT}USD"
else
    gcloud billing budgets create \
        --billing-account="${BILLING_ACCOUNT}" \
        --display-name="${BUDGET_NAME}" \
        --budget-amount="${BUDGET_AMOUNT}USD" \
        --filter-projects="projects/${PROJECT_ID}" \
        --threshold-rule=percent=0.5 \
        --threshold-rule=percent=0.9 \
        --threshold-rule=percent=1.0
fi
info "Alerts at 50%, 90%, and 100% go to the billing account admins."

say "Limits applied"
info "Kill switch if something goes wrong: ./scripts/emergency-shutdown.sh"
