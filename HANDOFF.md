# HANDOFF

## Do this first
```bash
npm install            # generates package-lock.json: commit it
npm run check          # lint + typecheck + unit/component tests + build
npx playwright install chromium && npm run test:e2e
```
Update `TEST_REPORT.md` with the real results. Until this passes, the project is source-complete but **not build-verified**.

## Information POLYX must supply (nothing was invented)
- **Contact email** → `NEXT_PUBLIC_CONTACT_EMAIL`. Until set, the form says no destination exists.
- **Production domain** → `NEXT_PUBLIC_SITE_URL` (canonical, sitemap, absolute OG URLs, JSON-LD `url`).
- **Team**: role, bio, skills, expertise, LinkedIn/GitHub/website, portrait for Danial Karimi, Mohammad Sadegh Tolaei, Abolfazl Sadeghian (`src/content/team.ts`). Placeholders are shown until then.
- **Technologies** the team confirms for Backend, AI & Data, Mobile & Web, Infrastructure (`technologies.ts`). Next.js and React appear only as "used on this website".
- **Projects** with real screenshots (`projects.ts`). The section shows a labelled empty state until then.
- **Social links** (`social.ts`); unset links are hidden.
- Optional: confirm the Persian copy (hero headline, services, process, FAQ) with the team.

## Decisions worth knowing
- **One font weight.** Yekan Bakh Regular only: no bold anywhere; hierarchy by size, colour and space. Supplying more weights would let headings gain contrast.
- **Reverse logo.** The supplied horizontal lockup has a black wordmark and black tile, invisible on the dark UI. `POLYX_05_lockup_horizontal_reverse.svg` was derived by swapping black/white fills only (geometry untouched). Please replace it with an official reverse file. The hero draws the symbol's exact official paths in white as an "engineering drawing" element; it is not a second logo.
- **Plain CSS tokens**, no Tailwind or UI kit, to keep the dependency surface to `next`, `react`, `react-dom`.
- **Reveal animation** is limited to the process timeline; content is visible without JavaScript or with reduced motion.
- **Form** has no backend by design: `mailto:` draft or an honest "not configured" state, with copy-to-clipboard.
- **Not added deliberately:** CSP header (needs the final domain), analytics, cookie banner, i18n routing (structure is ready).

## Known gaps
No build, lockfile, ESLint, Vitest, Playwright Test, axe or Lighthouse run (see `TEST_REPORT.md`). No Firefox/Safari checks. No real-device checks. No deployment.
