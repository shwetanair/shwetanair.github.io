# Portfolio Website: Plan and PRD

Version 1.1 · Stack: Astro + TypeScript + Tailwind v4 · Single page · Warm brand · Mobile-first

Source: "Portfolio Website: Plan and PRD" (Claude Doc, https://claude.ai/artifact/Fb5xf1wB3iyP8VxhGq6Gh8). This copy lives in the repo so the milestones and their done-checks are versioned with the code.

## 1. Product Requirements

**Goal.** A fast, maintainable site that presents my projects, achievements, and resume, and shows senior-level engineering judgment through architecture and decision write-ups.

**Audience.** Hiring managers and recruiters (primary), engineering peers and collaborators (secondary).

**Success metrics.**

- Lighthouse 95+ on mobile (performance, accessibility, SEO, best practices)
- Home page loads in under 2s on a throttled 4G connection
- No horizontal scroll at 320px; tap targets at least 44px
- Resume reachable in at most 2 taps from anywhere on the page

**Functional requirements.**

- **Page:** one scrolling page with a sticky header (hamburger menu on mobile) and sections Hero, About me, Skills, Portfolio and projects, Experience, Contact
- **Hero:** pitch, architecture figure, CTAs (projects, resume)
- **Projects:** cards with summary, decision note, tags, and links to architecture, demo and repo; optional tag filter
- **Experience:** timeline of roles and achievements rendered from content files
- **Resume:** downloadable PDF generated from one `resume.json`, linked from the hero and Experience
- **Contact:** mailto or form with spam protection
- **Site-wide:** light mode by default with a dark mode toggle, SEO and Open Graph, sitemap, 404, analytics (optional)
- **Later routes:** project case-study pages and a blog (M11 to M13)

**Non-functional requirements.**

- Mobile-first, responsive, accessible (WCAG AA)
- Content as typed Markdown/MDX with Zod schemas; no content hardcoded in components
- Near-zero JS by default; React islands only where interactive, hydrated lazily
- Every module testable on its own; CI gates on lint, tests, and Lighthouse budgets

**Out of scope for the portfolio.** Login, subscriptions, and paywall. These become showcase projects (see section 4).

## 2. Sitemap

- `/` Single page, sections in order: `#home` Hero, `#about` About me, `#skills` Skills, `#projects` Portfolio and projects, `#experience` Experience and achievements, `#contact` Contact
- `/resume.pdf` Downloadable resume, generated in CI
- `/404` Not found
- Generated: `/sitemap.xml`, `/robots.txt`
- Later routes (M11 to M13): `/projects/[slug]` case studies, including the design system UI/UX case study; `/blog`, `/blog/[slug]`, `/rss.xml`

Primary nav (sticky, hamburger on mobile): About, Skills, Projects, Experience, Contact, plus the theme toggle. Resume is a button in the hero and the Experience section.

## 3. Delivery Plan

Each module is standalone and has its own done-check. E2E tests run on a mobile project (iPhone 13) and a desktop project (Chrome).

| #   | Module                                                                                          | Done when                                                  |
| --- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| M0  | Foundations: repo, Astro, TS, Tailwind v4, lint, CI, design tokens (warm brand, light default)  | CI green; blank page on a preview URL                      |
| M1  | Layout shell: sticky header, hamburger menu on mobile, footer, skip link, theme toggle          | Menu works at 390px; no horizontal scroll                  |
| M2  | Content model: Zod schemas for project, achievement, experience, ADR, post                      | Build fails on invalid frontmatter                         |
| M3  | Hero, About and Skills sections                                                                 | Hero fits above the fold on a 667px phone                  |
| M4  | Projects section: cards with decision notes, optional tag filter island                         | Filter unit-tested; one-column cards on mobile             |
| M5  | Experience and achievements timeline                                                            | Correct order; no overflow at 320px                        |
| M6  | Resume: JSON, print CSS, CI-built PDF linked from the page                                      | Schema valid; PDF is 1-2 pages                             |
| M7  | Contact                                                                                         | Validation tests pass; mocked submit works                 |
| M8  | SEO and sharing: meta, OG images, sitemap, structured data                                      | Script asserts title, description, canonical on every page |
| M9  | Quality pass: Lighthouse CI, axe, images, fonts, real-device check                              | CI fails below thresholds                                  |
| M10 | Deploy: GitHub Pages workflow, base path, HTTPS, 404; custom domain later                       | Production smoke test passes                               |
| M11 | Blog (new `/blog` route): collection, tags, RSS, search (Pagefind)                              | Schema tests; mobile e2e                                   |
| M12 | Project deep-dives (new `/projects/[slug]` routes): ADR collection, build-time Mermaid diagrams | Diagrams render with no client JS                          |
| M13 | Demo embedding: sandboxed, click-to-load iframe                                                 | Nothing loads until click; fallback link if framing fails  |

**Sequence.** M0 to M10 first, deploying after M3 and shipping each module behind a preview URL. M11 to M13 follow and add routes beyond the single page.

## 4. Showcase Projects (separate apps)

Auth and paywall are built as standalone projects on their own subdomains and presented on the portfolio like any other project, with architecture and ADR pages.

- **Members Paywall:** authentication (Better Auth, Clerk, or Supabase Auth), Postgres with Drizzle, Stripe Checkout and webhooks, server-side entitlement checks. Next.js or Astro on-demand routes are both fine.
- **Key requirements:** premium content must never appear in raw HTML for non-subscribers; webhook signatures verified; Stripe test mode with replayable webhooks.
- **Portfolio side:** a project page with architecture diagram, ADRs (auth provider choice, entitlement model, tax handling), a sandboxed demo with test credentials, and the repo link.

## 5. Design System

`style-guide.md` is the source of truth for all UI tokens.

- **Brand and mode:** warm terracotta brand (hue 18°), light mode by default, dark mode through the toggle. The cool palette stays in the guide as an alternate.
- **Tokens only:** semantic colors, 8pt spacing, 1.200 type scale in Inter, three radii, two shadows.
- **Accessibility:** text at least 4.5:1, interface strokes at least 3:1, checked by script. Known exception: warm brand text on `fill` is 4.30:1, so tags and badges use `text-strong`.
- **Case study:** the design system is also a featured UI/UX case study (`case-study.md`), credited to Adham Dannaway's guide as written in `README.md`.

## 6. Delegation

| AI drafts                                        | I own                                 |
| ------------------------------------------------ | ------------------------------------- |
| Scaffolding, config, CI, schemas                 | Architecture approval                 |
| Components, responsive CSS, SEO and perf scripts | Design taste and final layout         |
| Copy drafts from my notes                        | Facts, metrics, my real role, voice   |
| Resume JSON structure, print CSS, PDF pipeline   | Resume accuracy                       |
| Deploy and DNS walkthroughs                      | Domain, hosting, and API-key accounts |
| Showcase project code (auth, payments)           | Line-by-line security review          |

## 7. Risks

- **Embellished copy:** AI may overstate results. Mitigation: I verify every claim.
- **Heavy demos hurting mobile:** click-to-load and separate subdomains.
- **Scope creep from showcase projects:** they ship on their own timeline and never block the portfolio.

## 8. Open Items

- Hosting: GitHub Pages for now. Custom domain name still open
- Positioning statement and 3 to 5 featured projects
- Raw material: project metrics, links, resume draft
- Case study TODOs: Lighthouse scores, real-device notes, usability test, what I changed from AI output
- Hover and status tokens (`brand-hover`, error, success), if needed

## 9. Implementation status (M8 to M13)

| Module           | Status      | Notes                                                                                                                               |
| ---------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| M8               | Done        | Canonical, Open Graph, Twitter card, Person JSON-LD on home, `sitemap.xml`, `robots.txt`, OG image; `npm run test:seo`              |
| M9               | Partly done | axe WCAG AA e2e test and Lighthouse CI budgets (`npm run lhci`) pass locally. Real-device check and self-hosting fonts are not done |
| M10              | Partly done | Custom 404 page; `smoke` job checks the deployed URL. Custom domain still open                                                      |
| M11              | Deferred    | Blog hidden: no route, feed or search yet                                                                                           |
| M12              | Partly done | `/projects/[slug]` pages and ADR collection built. Build-time Mermaid diagrams not built                                            |
| M13              | Done        | Click-to-load sandboxed iframe with a fallback link; only https URLs embed                                                          |
| Showcase paywall | Deferred    | Stays a draft until built                                                                                                           |
