# graph-attract.io

A static site served by nginx on Cloud Run. It has no application server, database or login.

## What is in it

- `site/index.html` is the front page, Seagull Over Ocean: an Atari BASIC type-in running on a small emulation of the Atari screen and sound chip.
- `site/astral/` is the astral screensaver, a canvas of drifting particles and graph edges. The front page does not link to it.
- `site/vendor/three.min.js` is three.js r128, served from the site so the pages run no third-party script.
- `nginx/default.conf.template` is the nginx configuration. It sets the security headers, redirects `www.graph-attract.io` to `graph-attract.io`, and answers 410 Gone, with a small page that links home, for any unknown path and for a front-page request whose query string holds anything but tracking tags. Search engines then drop the retired WordPress site's URLs.
- `Dockerfile` builds the image. `cloudbuild.yaml`, `config.env` and `scripts/` deploy it to Cloud Run.

The front page loads three typefaces from Google Fonts. The Content-Security-Policy header in the nginx configuration allows those two Google origins and nothing else outside the site.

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
