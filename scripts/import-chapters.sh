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
# Left to itself, the build imports three.js from jsDelivr. This site runs no
# third-party script, so the script sets the build's THREE_URL to a copy under
# site/vendor/three-<version>/, and copies three.js there from the beach
# project's node_modules. It also drops the source-map comments, since the
# maps are not published.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

BEACH="${1:-}"
[[ -n "${BEACH}" ]] || die "Usage: $0 <beach-checkout>"
BEACH="$(cd "${BEACH}" && pwd)"
[[ -f "${BEACH}/tools/build.mjs" && -f "${BEACH}/chapters.html" ]] \
    || die "${BEACH} has no tools/build.mjs or chapters.html; check out the beach project's chapters branch there."
grep -q 'process\.env\.THREE_URL' "${BEACH}/tools/build.mjs" \
    || die "${BEACH}/tools/build.mjs does not read THREE_URL; the beach checkout predates 27dacfd."
[[ -d "${BEACH}/node_modules/three" ]] || die "Run npm install in ${BEACH} first."

SITE="${REPO_ROOT}/site"
DIST="${BEACH}/dist"
THREE_VERSION="$(node -p "require('${BEACH}/node_modules/three/package.json').version")"
VENDOR="vendor/three-${THREE_VERSION}"
# Relative, so the page and the beach worker (both at the site root) resolve it
# to the same file.
LOCAL_URL="./${VENDOR}/three.module.js"

say "Building the chapters piece in ${BEACH}"
info "branch $(git -C "${BEACH}" branch --show-current), commit $(git -C "${BEACH}" rev-parse --short HEAD)"
[[ -z "$(git -C "${BEACH}" status --porcelain)" ]] || warn "${BEACH} has uncommitted changes; they go into the build."
(cd "${BEACH}" && THREE_URL="${LOCAL_URL}" npm run --silent build)

# The import copies a fixed set of files. Check dist/ against it before
# anything in site/ is deleted, so a build that adds a file (a second worker,
# a licence notice) or drops one stops here, with site/ untouched.
COPIED=(index.html chapters.js beachWorker.js chapter3.css assets)
for f in "${DIST}"/*; do
    case "${f##*/}" in
        index.html|chapters.js|beachWorker.js|chapter3.css|assets) ;;
        chapters.html|DEPLOY.md|*.map) ;;   # a second name for the page, deploy notes, source maps
        *) die "dist/ has ${f##*/}, which this import does not copy; the build's output has changed shape." ;;
    esac
done
for f in "${COPIED[@]}"; do
    [[ -e "${DIST}/${f}" ]] || die "dist/${f} is missing; the build's output has changed shape."
done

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
sed -i '/^\/\/# sourceMappingURL=/d' "${SITE}/chapters.js" "${SITE}/beachWorker.js"

if grep -l 'cdn\.jsdelivr\.net\|sourceMappingURL' "${SITE}/index.html" "${SITE}/chapters.js" "${SITE}/beachWorker.js"; then
    die "The files above still name jsDelivr or a source map; the build's output has changed shape."
fi
grep -qF "${LOCAL_URL}" "${SITE}/chapters.js" && grep -qF "${LOCAL_URL}" "${SITE}/beachWorker.js" \
    || die "The bundles do not import ${LOCAL_URL}; the build's output has changed shape."

info "three.js ${THREE_VERSION} from site/${VENDOR}/"
info "Preview with ./scripts/preview.sh and open http://localhost:8080"
