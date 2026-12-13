#!/usr/bin/env bash
# Copy the static build of the chapters piece (Seagull Over Ocean, then the
# beach it hands over to) from the beach project into site/, as the front page.
#
# Usage: ./scripts/import-chapters.sh <beach-checkout>
#
# <beach-checkout> is a checkout of the beach project on the branch to publish,
# with its npm dependencies installed. The script runs its build (npm run build,
# which writes <beach-checkout>/dist/), then copies the page, its two bundles,
# its stylesheet and its textures into site/.
#
# The build imports three.js from jsDelivr. This site runs no third-party
# script, so the script copies three.js from the beach project's node_modules
# into site/vendor/three-<version>/ and points every import at that copy. It
# also drops the source-map comments, since the maps are not published.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

BEACH="${1:-}"
[[ -n "${BEACH}" ]] || die "Usage: $0 <beach-checkout>"
BEACH="$(cd "${BEACH}" && pwd)"
[[ -f "${BEACH}/tools/build.mjs" && -f "${BEACH}/chapters.html" ]] \
    || die "${BEACH} has no tools/build.mjs or chapters.html; check out the beach project's chapters branch there."
[[ -d "${BEACH}/node_modules/three" ]] || die "Run npm install in ${BEACH} first."

SITE="${REPO_ROOT}/site"
DIST="${BEACH}/dist"
THREE_VERSION="$(node -p "require('${BEACH}/node_modules/three/package.json').version")"
CDN_URL="https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/build/three.module.js"
VENDOR="vendor/three-${THREE_VERSION}"
LOCAL_URL="./${VENDOR}/three.module.js"

say "Building the chapters piece in ${BEACH}"
info "branch $(git -C "${BEACH}" branch --show-current), commit $(git -C "${BEACH}" rev-parse --short HEAD)"
[[ -z "$(git -C "${BEACH}" status --porcelain)" ]] || warn "${BEACH} has uncommitted changes; they go into the build."
(cd "${BEACH}" && npm run --silent build)

say "Copying into site/"
# The files a previous import placed, so a file the new build no longer has
# does not linger. gone.html, robots.txt and astral/ are the site's own.
rm -rf "${SITE}/index.html" "${SITE}/chapters.js" "${SITE}/beachWorker.js" "${SITE}/chapter3.css" \
       "${SITE}/assets" "${SITE}"/vendor/three-*
cp "${DIST}/index.html" "${DIST}/chapters.js" "${DIST}/beachWorker.js" "${DIST}/chapter3.css" "${SITE}/"
cp -r "${DIST}/assets" "${SITE}/assets"
# The texture READMEs say where each texture came from; the image does not
# publish *.md, so they stay in the repository only.
mkdir -p "${SITE}/${VENDOR}"
cp "${BEACH}/node_modules/three/build/three.module.js" \
   "${BEACH}/node_modules/three/build/three.core.js" \
   "${BEACH}/node_modules/three/LICENSE" "${SITE}/${VENDOR}/"

say "Pointing three.js at ${LOCAL_URL}"
for f in index.html chapters.js beachWorker.js; do
    sed -i -e "s#${CDN_URL}#${LOCAL_URL}#g" -e '/^\/\/# sourceMappingURL=/d' "${SITE}/${f}"
done
# The build appends a crossorigin attribute for the CDN; same-origin needs none.
sed -i "s#<link rel=\"modulepreload\" href=\"${LOCAL_URL}\" crossorigin>#<link rel=\"modulepreload\" href=\"${LOCAL_URL}\">#" "${SITE}/index.html"

if grep -l 'cdn\.jsdelivr\.net\|sourceMappingURL' "${SITE}/index.html" "${SITE}/chapters.js" "${SITE}/beachWorker.js"; then
    die "The files above still name jsDelivr or a source map; the build's output has changed shape."
fi
grep -q "${LOCAL_URL}" "${SITE}/chapters.js" && grep -q "${LOCAL_URL}" "${SITE}/beachWorker.js" \
    || die "The bundles do not import ${LOCAL_URL}; the build's output has changed shape."

info "three.js ${THREE_VERSION} from site/${VENDOR}/"
info "Preview with ./scripts/preview.sh and open http://localhost:8080"
