# graph-attract.io

A static site served by nginx on Cloud Run. It has no application server, database or login.

## What is in it

- The front page is the chapters piece. It opens on Seagull Over Ocean, an Atari BASIC type-in running on a small emulation of the Atari screen and sound chip. Its switch morphs the page into the beach the program became in the imagination, and from there the page hands over to a real-time three.js beach north of Big Sur, which the visitor can walk. `site/index.html`, `site/chapters.js`, `site/beachWorker.js` (the beach, which runs in a Web Worker), `site/chapter3.css` and `site/assets/` (its textures) are the static build of the beach project's chapters branch. Do not edit them here: change the beach project and import again (below).
- `site/vendor/three-0.187.0/` is three.js r187, served from the site so the pages run no third-party script.
- `site/astral/` is the astral screensaver, a canvas of drifting particles and graph edges. The front page does not link to it.
- `nginx/default.conf.template` is the nginx configuration. It sets the security headers, redirects `www.graph-attract.io` to `graph-attract.io`, and answers 410 Gone, with a small page that links home, for any unknown path and for a front-page request whose query string holds anything but tracking tags. Search engines then drop the retired WordPress site's URLs.
- `Dockerfile` builds the image. `cloudbuild.yaml`, `config.env` and `scripts/` deploy it to Cloud Run.

The front page loads four typefaces from Google Fonts. The Content-Security-Policy header in the nginx configuration allows those two Google origins and nothing else outside the site. Scripts run only from the site's own files, and the beach's worker fetches only from the site.

## Update the front page

The front page is built in the beach project, a separate local repository, from its `feat/chapters` branch. The commit that adds each import names the beach commit it was built from. To publish a new version of it:

```bash
./scripts/import-chapters.sh <beach-checkout>
```

`<beach-checkout>` is a checkout of that branch with `npm install` run. The script builds it, copies the page, the bundles, the stylesheet and the textures into `site/`, copies three.js from the beach project's `node_modules` into `site/vendor/three-<version>/`, and points the bundles' three.js import at that copy instead of jsDelivr. Then preview it, and commit `site/` through a PR.

The page reads a few test switches from the query string, such as `?quality=low` or `?now=18:30`. On this site they answer 410 Gone, like every other front-page query string, so they work only on the beach project's own server.

The page's scripts and stylesheet keep fixed names, so nginx has browsers revalidate them on every load. three.js sits in a folder named for its version, and the textures under `site/assets/` are cached for a week. A texture whose content changes therefore needs a new file name in the beach project; under the old name, returning visitors would see the old image for up to a week.

## Preview locally

```bash
docker compose up --build
```

Then open http://localhost:8080.

## Deploy

`config.env` holds the project, service and domain names, and every script in `scripts/` reads it. The billing account ID is not in the current files: copy `config.local.env.example` to `config.local.env`, which git ignores, and fill it in.

| Script | What it does |
|---|---|
| `bootstrap-project.sh` | Creates the project, links billing, enables the APIs, and creates the Artifact Registry repository and the runtime service account. Safe to re-run. |
| `deploy.sh` | Builds and deploys through Cloud Build without a git push. |
| `create-trigger.sh` | Creates the Cloud Build trigger that redeploys on a push to `main`. |
| `set-spending-limits.sh` | Sets the Cloud Run instance limits and a monthly billing budget. |
| `verify-domains.sh` | Proves ownership of the domain to Google through a DNS record. |
| `setup-custom-domain.sh` | Maps the hostnames to the Cloud Run service and prints the DNS records it needs. |
| `sync-dns.sh` | Writes those DNS records to Porkbun. |
| `check-dns.sh` | Checks DNS, certificates and the live HTTP response for each hostname. |
| `preview.sh` | Builds and runs the image locally and checks the redirect. |
| `emergency-shutdown.sh` | Takes the site offline by scaling it to zero, or deletes the service with `--delete`. |

`lib.sh` and `porkbun.sh` are shared helpers. The DNS scripts need Porkbun API keys in `.env.porkbun`, which git ignores; `.env.porkbun.example` shows the format. The scripts that write DNS records make no change unless run with `--apply`.

`cloudbuild.yaml` builds the image, pushes it to Artifact Registry and deploys it to Cloud Run. Its substitution defaults mirror `config.env`.

## History

This repository held a WordPress install until December 2026. That site was compromised through a WordPress core vulnerability (CVE-2026-63030 with CVE-2026-60137) and was retired. The WordPress files are in the git history before the commit that removes them.
