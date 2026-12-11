#!/usr/bin/env bash
# Shared helpers. Every script sources this; it loads config.env and pins gcloud
# to the configured project so a stray `gcloud config set project` cannot
# redirect a deploy at the wrong place.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# shellcheck disable=SC1091
# Values kept out of the committed config, such as BILLING_ACCOUNT, come from the
# environment or from config.local.env, which git ignores. The environment wins.
ENV_BILLING_ACCOUNT="${BILLING_ACCOUNT:-}"
# shellcheck disable=SC1091
source "${REPO_ROOT}/config.env"
if [[ -f "${REPO_ROOT}/config.local.env" ]]; then
    # shellcheck disable=SC1091
    source "${REPO_ROOT}/config.local.env"
fi
[[ -n "${ENV_BILLING_ACCOUNT}" ]] && BILLING_ACCOUNT="${ENV_BILLING_ACCOUNT}"

IMAGE="${REGION}-docker.pkg.dev/${PROJECT_ID}/${AR_REPO}/${IMAGE_NAME}"
RUNTIME_SA_EMAIL="${RUNTIME_SA}@${PROJECT_ID}.iam.gserviceaccount.com"

# Every gcloud call in these scripts goes through gc so --project is never implicit.
gc() { gcloud --project="${PROJECT_ID}" "$@"; }

say()  { printf '\n\033[1m==> %s\033[0m\n' "$*"; }
info() { printf '    %s\n' "$*"; }
warn() { printf '\033[33m    ! %s\033[0m\n' "$*" >&2; }
die()  { printf '\033[31m    x %s\033[0m\n' "$*" >&2; exit 1; }

confirm() {
    local prompt="${1:-Proceed?}" reply
    read -r -p "    ${prompt} [y/N] " reply
    [[ "${reply}" =~ ^[Yy]$ ]] || die "Cancelled."
}

need_gcloud() {
    command -v gcloud >/dev/null || die "gcloud not found on PATH."
    # grep reads a here-string, not a pipe: grep -q exiting early on a pipe can
    # make gcloud fail under pipefail and report an account as missing.
    grep -q . <<<"$(gcloud auth list --filter=status:ACTIVE --format='value(account)' 2>/dev/null)" \
        || die "No active gcloud account. Run: gcloud auth login"
}

need_billing_account() {
    [[ -n "${BILLING_ACCOUNT:-}" && "${BILLING_ACCOUNT}" != *X* ]] \
        || die "BILLING_ACCOUNT is not set. Copy config.local.env.example to config.local.env and fill it in."
}

project_exists() {
    gcloud projects describe "${PROJECT_ID}" >/dev/null 2>&1
}

service_url() {
    gc run services describe "${SERVICE_NAME}" --region="${REGION}" \
        --format='value(status.url)' 2>/dev/null
}
