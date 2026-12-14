# HANDOFF

## State

The site is build-verified and test-verified. `README.md` documents the architecture, the
two-theme token contract and the content workflow; `TEST_REPORT.md` records the real results.

## Start here

```bash
npm install
npm run dev                  # http://localhost:3000
npm run check                # lint + typecheck + unit tests + build
npm run build && npm run test:e2e
```

## Information POLYX must still supply (nothing was invented)

- **Contact email** → `NEXT_PUBLIC_CONTACT_EMAIL`. Until set, the form says no destination exists.
- **Production domain** → `NEXT_PUBLIC_SITE_URL` (canonical, sitemap, absolute OG URLs, JSON-LD `url`).
- **Team portraits and biographies** (`src/content/team.ts`); placeholders are shown until then.
- **Projects** with real screenshots (`src/content/projects.ts`). The section shows a labelled empty state until then.
- **Social links** (`src/content/social.ts`); unset links are hidden.
- Optional: confirm the Persian copy (hero headline, services, process, FAQ) with the team.

## Design notes

- The visual language is inspired by modern developer-platform sites: floating rounded
  header, editor-window hero visual, card mosaic, code-panel services, horizontal process
  timeline. The palette stays POLYX blue (electric/cobalt/sapphire on deep navy).
- Hero layer rows and the stack strip read technology names from `src/content/technologies.ts`;
  they never duplicate data.
- Decorative pieces (section kickers, window paths) are chrome, not content.
