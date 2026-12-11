#!/usr/bin/env bash
# Manual build-and-deploy through Cloud Build. Use this for the first deploy and
# for anything you want live without a git push.
# Usage: ./scripts/deploy.sh [tag]

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
need_gcloud

TAG="${1:-manual-$(date +%Y%m%d-%H%M%S)}"

project_exists || die "Project ${PROJECT_ID} not found. Run ./scripts/bootstrap-project.sh first."

say "Submitting build ${TAG} to Cloud Build"
gc builds submit \
    --config="${REPO_ROOT}/cloudbuild.yaml" \
    --substitutions="_SERVICE_NAME=${SERVICE_NAME},_REGION=${REGION},_AR_REPO=${AR_REPO},_IMAGE_NAME=${IMAGE_NAME},_RUNTIME_SA=${RUNTIME_SA},_TAG=${TAG},_CANONICAL_HOST=${CANONICAL_HOST},_REDIRECT_HOSTS=${REDIRECT_HOSTS},_MIN_INSTANCES=${MIN_INSTANCES},_MAX_INSTANCES=${MAX_INSTANCES},_MEMORY=${MEMORY},_CPU=${CPU},_CONCURRENCY=${CONCURRENCY},_REQUEST_TIMEOUT=${REQUEST_TIMEOUT}" \
    "${REPO_ROOT}"

URL="$(service_url)"
say "Deployed"
info "Image:   ${IMAGE}:${TAG}"
info "Service: ${URL}"
info "Verify:  curl -sSI ${URL}/"
