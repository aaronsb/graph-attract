#!/usr/bin/env bash
# Build and run the site locally exactly as Cloud Run runs it, then smoke-test
# the routing that only shows up under a real Host header.
# Usage: ./scripts/preview.sh [port]

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

PORT_LOCAL="${1:-8080}"
NAME="graph-attract-preview"

command -v docker >/dev/null || die "docker not found on PATH."

say "Building"
docker build -q -t graph-attract-site:local "${REPO_ROOT}" >/dev/null

docker rm -f "${NAME}" >/dev/null 2>&1 || true
docker run -d --name "${NAME}" -p "127.0.0.1:${PORT_LOCAL}:8080" \
    -e "CANONICAL_HOST=${CANONICAL_HOST}" \
    -e "REDIRECT_HOSTS=${REDIRECT_HOSTS}" \
    graph-attract-site:local >/dev/null

for _ in $(seq 1 20); do
    curl -sf -o /dev/null "http://localhost:${PORT_LOCAL}/healthz" && break
    sleep 0.25
done

say "Serving on http://localhost:${PORT_LOCAL}"
info "Canonical host:  curl -sSI -H 'Host: ${CANONICAL_HOST}' http://localhost:${PORT_LOCAL}/"
for host in ${REDIRECT_HOSTS}; do
    printf '    %-22s -> %s\n' "${host}" \
        "$(curl -sSI -H "Host: ${host}" "http://localhost:${PORT_LOCAL}/" | awk 'tolower($1)=="location:"{print $2}' | tr -d '\r')"
done
info "Stop it with: docker rm -f ${NAME}"
