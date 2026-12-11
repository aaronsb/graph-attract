#!/usr/bin/env bash
# Create the Cloud Build trigger that redeploys on push to main.
# Requires the GitHub repo to be connected to Cloud Build once, by hand, on the
# "1st gen" tab with the Cloud Build GitHub App:
#   https://console.cloud.google.com/cloud-build/triggers/connect
# Usage: ./scripts/create-trigger.sh

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud

TRIGGER_NAME="${SERVICE_NAME}-deploy"
# A repository connected through the Cloud Build GitHub App (1st gen) is
# registered in the global region, so the trigger lives there too. REGION is
# still where the build pushes the image and deploys the service.
TRIGGER_REGION="global"
# Cloud Build rejects a trigger that names no service account in newer projects.
# This is the account bootstrap-project.sh grants the deploy roles to.
PROJECT_NUMBER="$(gcloud projects describe "${PROJECT_ID}" --format='value(projectNumber)')"
BUILD_SA="projects/${PROJECT_ID}/serviceAccounts/${PROJECT_NUMBER}-compute@developer.gserviceaccount.com"

say "Creating trigger ${TRIGGER_NAME}"
info "Repo:   ${GITHUB_OWNER}/${GITHUB_REPO}"
info "Branch: ${GITHUB_BRANCH}"
info "Runs as: ${BUILD_SA}"

if gc builds triggers describe "${TRIGGER_NAME}" --region="${TRIGGER_REGION}" >/dev/null 2>&1; then
    warn "Trigger ${TRIGGER_NAME} already exists; delete it first to recreate:"
    warn "  gcloud builds triggers delete ${TRIGGER_NAME} --region=${TRIGGER_REGION} --project=${PROJECT_ID}"
    exit 0
fi

# _TAG resolves to the commit SHA at build time, so every image is traceable to a commit.
gc builds triggers create github \
    --name="${TRIGGER_NAME}" \
    --region="${TRIGGER_REGION}" \
    --service-account="${BUILD_SA}" \
    --repo-name="${GITHUB_REPO}" \
    --repo-owner="${GITHUB_OWNER}" \
    --branch-pattern="${GITHUB_BRANCH}" \
    --build-config=cloudbuild.yaml \
    --description="Build and deploy the graph-attract static site on push to main" \
    --include-logs-with-status \
    --substitutions="_SERVICE_NAME=${SERVICE_NAME},_REGION=${REGION},_AR_REPO=${AR_REPO},_IMAGE_NAME=${IMAGE_NAME},_RUNTIME_SA=${RUNTIME_SA},_TAG=\$SHORT_SHA,_CANONICAL_HOST=${CANONICAL_HOST},_REDIRECT_HOSTS=${REDIRECT_HOSTS},_MIN_INSTANCES=${MIN_INSTANCES},_MAX_INSTANCES=${MAX_INSTANCES},_MEMORY=${MEMORY},_CPU=${CPU},_CONCURRENCY=${CONCURRENCY},_REQUEST_TIMEOUT=${REQUEST_TIMEOUT}"

say "Trigger created"
info "Run it now: gcloud builds triggers run ${TRIGGER_NAME} --branch=main --region=${TRIGGER_REGION} --project=${PROJECT_ID}"
