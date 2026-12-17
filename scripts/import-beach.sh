#!/usr/bin/env bash
# Build the standalone beach with same-origin Three.js, then import its static files.
# Usage: ./scripts/import-beach.sh <beach-checkout>
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

BEACH="${1:-}"
[[ -n "${BEACH}" ]] || die "Usage: $0 <beach-checkout>"
BEACH="$(cd "${BEACH}" && pwd)"
[[ -f "${BEACH}/tools/build.mjs" && -f "${BEACH}/index.html" ]] \
    || die "${BEACH} has no tools/build.mjs or index.html."
grep -q 'process\.env\.THREE_URL' "${BEACH}/tools/build.mjs" \
    || die "${BEACH}/tools/build.mjs does not read THREE_URL; the beach checkout predates 27dacfd."
[[ -d "${BEACH}/node_modules/three" ]] || die "Run npm install in ${BEACH} first."

SITE="${REPO_ROOT}/site"
DIST="${BEACH}/dist-beach"
THREE_VERSION="$(node -p "require('${BEACH}/node_modules/three/package.json').version")"
VENDOR="vendor/three-${THREE_VERSION}"
# Both the module preload and bundle resolve this from the site root.
LOCAL_URL="./${VENDOR}/three.module.js"

say "Building the standalone beach in ${BEACH}"
info "branch $(git -C "${BEACH}" branch --show-current), commit $(git -C "${BEACH}" rev-parse --short HEAD)"
[[ -z "$(git -C "${BEACH}" status --porcelain)" ]] || warn "${BEACH} has uncommitted changes; they go into the build."
(cd "${BEACH}" && THREE_URL="${LOCAL_URL}" npm run --silent build -- --beach)

# The import copies a fixed set of files. Check dist-beach/ against it before
# anything in site/ is deleted, so a build that adds a file (a second worker,
# a licence notice) or drops one stops here, with site/ untouched.
COPIED=(index.html beach.js assets)
for f in "${DIST}"/*; do
    case "${f##*/}" in
        index.html|beach.js|assets) ;;
        *) die "dist-beach/ has ${f##*/}, which this import does not copy; the build's output has changed shape." ;;
    esac
done
for f in "${COPIED[@]}"; do
    [[ -e "${DIST}/${f}" ]] || die "dist-beach/${f} is missing; the build's output has changed shape."
done

if grep -l 'cdn\.jsdelivr\.net\|sourceMappingURL\|type="importmap"' "${DIST}/index.html" "${DIST}/beach.js"; then
    die "Unexpected external dependency, import map or source map."
fi
grep -qF "${LOCAL_URL}" "${DIST}/beach.js" || die "Missing local three.js import."

say "Copying into site/"
# The files a previous import placed, so a file the new build no longer has
# does not linger. gone.html, robots.txt and astral/ are the site's own.
rm -rf "${SITE}/index.html" "${SITE}/chapters.js" "${SITE}/beachWorker.js" "${SITE}/chapter3.css" \
       "${SITE}/assets" "${SITE}"/vendor/three-*
cp -r "${COPIED[@]/#/${DIST}/}" "${SITE}/"
# The texture READMEs, copied with assets/, say where each texture came from;
# the image does not publish *.md, so they stay in the repository only.
mkdir -p "${SITE}/${VENDOR}"
# three.module.js imports three.core.js from beside it.
cp "${BEACH}/node_modules/three/build/three.module.js" \
   "${BEACH}/node_modules/three/build/three.core.js" \
   "${BEACH}/node_modules/three/LICENSE" "${SITE}/${VENDOR}/"
info "three.js ${THREE_VERSION} from site/${VENDOR}/"
info "Preview with ./scripts/preview.sh and open http://localhost:8080"
