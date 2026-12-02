# Portfolio (Astro + TypeScript + Tailwind v4)

M0 foundations and M1 layout shell. Design tokens live in `src/styles/global.css` (source of truth: `style-guide.md`).

## Commands

- `npm install` then commit `package-lock.json` (CI uses `npm ci`)
- `npm run format:write` once, before the first commit
- `npm run dev`, `npm run build`, `npm run preview`
- `npm run lint`, `npm run format`, `npm run check`
- `npx playwright install chromium` once, then `npm run test:e2e` (builds, serves, runs mobile 393px, 320px and desktop tests)

Requires Node 20.3 or newer (`.nvmrc`: 22).

## Deploy (GitHub Pages)

1. Push to a GitHub repository on the `main` branch (commit `package-lock.json`).
2. Repository Settings > Pages > Source: **GitHub Actions**.
3. Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the site.

URL: `https://<username>.github.io/<repo>/`, or `https://<username>.github.io/` if the repo is named `<username>.github.io`. `astro.config.mjs` sets `site` and `base` automatically in Actions.

Custom domain later: add `public/CNAME` with the domain, and set repository variables `SITE_URL` (for example `https://example.com`) and `BASE_PATH` (`/`).

Note: GitHub Pages on a private repository needs a paid GitHub plan, so a free account needs a public repo.

Deploys run CI first (lint, format, type check, e2e). A failing check blocks the deploy.
