#!/usr/bin/env bash
# Create the Cloud Build trigger that redeploys on push to main.
# Requires the GitHub repo to be connected to Cloud Build once, by hand:
#   https://console.cloud.google.com/cloud-build/triggers/connect
# Usage: ./scripts/create-trigger.sh

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud

TRIGGER_NAME="${SERVICE_NAME}-deploy"

say "Creating trigger ${TRIGGER_NAME}"
info "Repo:   ${GITHUB_OWNER}/${GITHUB_REPO}"
info "Branch: ${GITHUB_BRANCH}"

if gc builds triggers describe "${TRIGGER_NAME}" --region="${REGION}" >/dev/null 2>&1; then
    warn "Trigger ${TRIGGER_NAME} already exists; delete it first to recreate:"
    warn "  gcloud builds triggers delete ${TRIGGER_NAME} --region=${REGION} --project=${PROJECT_ID}"
    exit 0
fi

# _TAG resolves to the commit SHA at build time, so every image is traceable to a commit.
gc builds triggers create github \
    --name="${TRIGGER_NAME}" \
    --region="${REGION}" \
    --repo-name="${GITHUB_REPO}" \
    --repo-owner="${GITHUB_OWNER}" \
    --branch-pattern="${GITHUB_BRANCH}" \
    --build-config=cloudbuild.yaml \
    --description="Build and deploy the graph-attract static site on push to main" \
    --include-logs-with-status \
    --substitutions="_SERVICE_NAME=${SERVICE_NAME},_REGION=${REGION},_AR_REPO=${AR_REPO},_IMAGE_NAME=${IMAGE_NAME},_RUNTIME_SA=${RUNTIME_SA},_TAG=\$SHORT_SHA,_CANONICAL_HOST=${CANONICAL_HOST},_REDIRECT_HOSTS=${REDIRECT_HOSTS},_MIN_INSTANCES=${MIN_INSTANCES},_MAX_INSTANCES=${MAX_INSTANCES},_MEMORY=${MEMORY},_CPU=${CPU},_CONCURRENCY=${CONCURRENCY},_REQUEST_TIMEOUT=${REQUEST_TIMEOUT}"

say "Trigger created"
info "Run it now: gcloud builds triggers run ${TRIGGER_NAME} --branch=main --region=${REGION} --project=${PROJECT_ID}"
