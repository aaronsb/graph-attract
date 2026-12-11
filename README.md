# graph-attract.io

A static site served by nginx on Cloud Run. It has no application server, database or login.

## What is in it

- `site/index.html` is the front page, Seagull Over Ocean: an Atari BASIC type-in running on a small emulation of the Atari screen and sound chip.
- `site/astral/` is the astral screensaver, a canvas of drifting particles and graph edges. The front page does not link to it.
- `site/vendor/three.min.js` is three.js r128, served from the site so the pages run no third-party script.
- `nginx/default.conf.template` is the nginx configuration. It sets the security headers and redirects `www.graph-attract.io` to `graph-attract.io`.
- `Dockerfile` builds the image, and `cloudbuild.yaml` builds, pushes and deploys it to Cloud Run.

The front page loads three typefaces from Google Fonts. The Content-Security-Policy header in the nginx configuration allows those two Google origins and nothing else outside the site.

## Preview locally

```bash
docker compose up --build
```

Then open http://localhost:8080.

## Deploy

`cloudbuild.yaml` builds the image, pushes it to Artifact Registry and deploys it to Cloud Run. Its substitution defaults name the service, the Artifact Registry repository and the runtime service account; the build trigger overrides them for the project it runs in.

## History

This repository held a WordPress install until December 2026. That site was compromised through a WordPress core vulnerability (CVE-2026-63030 with CVE-2026-60137) and was retired. The WordPress files are in the git history before the commit that removes them.
