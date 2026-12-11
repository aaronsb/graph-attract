#!/usr/bin/env bash
# One-time project setup: create the project, link billing, enable APIs,
# create the Artifact Registry repo and the runtime service account.
# Safe to re-run; every step is idempotent.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud

APIS=(
    run.googleapis.com
    cloudbuild.googleapis.com
    artifactregistry.googleapis.com
    iam.googleapis.com
    billingbudgets.googleapis.com
    logging.googleapis.com
    monitoring.googleapis.com
)

say "Bootstrapping ${PROJECT_ID} in ${REGION}"

if project_exists; then
    info "Project ${PROJECT_ID} already exists."
else
    info "Creating project ${PROJECT_ID}..."
    gcloud projects create "${PROJECT_ID}" --name="${PROJECT_NAME}"
fi

say "Linking the billing account"
if gc billing projects describe "${PROJECT_ID}" --format='value(billingEnabled)' 2>/dev/null | grep -qi true; then
    info "Billing already enabled."
else
    need_billing_account
    gcloud billing projects link "${PROJECT_ID}" --billing-account="${BILLING_ACCOUNT}"
fi

say "Enabling APIs"
gc services enable "${APIS[@]}"
info "Enabled: ${APIS[*]}"

say "Creating Artifact Registry repo ${AR_REPO}"
if gc artifacts repositories describe "${AR_REPO}" --location="${REGION}" >/dev/null 2>&1; then
    info "Repo already exists."
else
    gc artifacts repositories create "${AR_REPO}" \
        --repository-format=docker \
        --location="${REGION}" \
        --description="graph-attract container images"
fi

say "Applying a cleanup policy to the image repo"
POLICY_FILE="$(mktemp)"
cat > "${POLICY_FILE}" <<'JSON'
[
  {
    "name": "keep-recent",
    "action": {"type": "Keep"},
    "mostRecentVersions": {"keepCount": 10}
  },
  {
    "name": "delete-stale",
    "action": {"type": "Delete"},
    "condition": {"olderThan": "30d", "tagState": "ANY"}
  }
]
JSON
gc artifacts repositories set-cleanup-policies "${AR_REPO}" \
    --location="${REGION}" --policy="${POLICY_FILE}" --no-dry-run
rm -f "${POLICY_FILE}"
info "Keeping the 10 most recent images; deleting anything older than 30 days."

say "Creating runtime service account ${RUNTIME_SA_EMAIL}"
if gc iam service-accounts describe "${RUNTIME_SA_EMAIL}" >/dev/null 2>&1; then
    info "Service account already exists."
else
    gc iam service-accounts create "${RUNTIME_SA}" \
        --display-name="graph-attract Cloud Run runtime"
fi
info "No roles granted: the site reads nothing but its own image layer."

say "Granting Cloud Build the roles it needs to deploy"
PROJECT_NUMBER="$(gcloud projects describe "${PROJECT_ID}" --format='value(projectNumber)')"
CB_SA="${PROJECT_NUMBER}-compute@developer.gserviceaccount.com"
for role in roles/run.admin roles/artifactregistry.writer roles/logging.logWriter; do
    gc projects add-iam-policy-binding "${PROJECT_ID}" \
        --member="serviceAccount:${CB_SA}" --role="${role}" \
        --condition=None --quiet >/dev/null
    info "  ${role} -> ${CB_SA}"
done

# Cloud Build must be able to act as the runtime service account to deploy with it.
gc iam service-accounts add-iam-policy-binding "${RUNTIME_SA_EMAIL}" \
    --member="serviceAccount:${CB_SA}" \
    --role=roles/iam.serviceAccountUser --quiet >/dev/null
info "  roles/iam.serviceAccountUser on ${RUNTIME_SA} -> ${CB_SA}"

say "Bootstrap complete"
info "Next: ./scripts/deploy.sh          (first manual deploy)"
info "      ./scripts/set-spending-limits.sh"
info "      ./scripts/create-trigger.sh   (once the GitHub repo exists)"
info "      ./scripts/setup-custom-domain.sh"
