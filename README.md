# Portfolio (Astro + TypeScript + Tailwind v4)

M0 foundations, M1 layout shell, M2 content model, M3 hero, about and skills. Design tokens live in `src/styles/global.css` (source of truth: `style-guide.md`).

## Commands

- `npm install` then commit `package-lock.json` (CI uses `npm ci`)
- `npm run format:write` once, before the first commit
- `npm run dev`, `npm run build`, `npm run preview`
- `npm run lint`, `npm run format`, `npm run check`
- `npm run test:unit` (schema tests, Vitest)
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

## Content (M2)

Entries are Markdown files with frontmatter in `src/content/projects`, `achievements` and `experience`. Schemas are in `src/lib/schemas.ts`; the build fails on invalid frontmatter (wrong type, missing field, unknown key, bad URL, non `YYYY-MM` dates). ADR and post schemas exist and are registered as collections in M11 and M12. Entries named "Placeholder" are sample text and must be replaced with verified facts.

Your name, headline, bio and skills live in `src/content/profile/main.md`. Set `resumeUrl` there once the resume PDF exists (M6) and the Download resume button appears.
