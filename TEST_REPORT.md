# TEST REPORT — NestJS-inspired visual redesign

All results below come from commands that were actually executed in this workspace
(Node 24.22.1, npm 11.19.1, Chromium 160 via Playwright).

## Commands and results

| Command | Result |
|---|---|
| `npm install` | ok (lockfile committed) |
| `npm run lint` | 0 warnings, 0 errors |
| `npm run typecheck` | 0 errors |
| `npm test` | **83 passed** (12 files) |
| `npm run build` | ok; `/` static, First Load JS 119 kB |
| `npm run test:e2e` (desktop + mobile projects) | **70 passed, 2 skipped** |
| `node scripts/contrast.mjs` | 26/26 colour pairs ≥ WCAG 2.2 AA |

## Unit and component tests (83)

- `content.test.ts` (16): navigation, services, process, team, FAQ (no numeric promises),
  projects, technologies, contact/social/SEO copy, design tokens (no green, no undefined
  custom property, no letter-spacing).
- `preservation.test.ts` (21): SHA-256 of all five brand SVGs, both font copies, `og.png`,
  `apple-icon.png`, `icon.svg`; the exact font loading in `layout.tsx`; full value
  snapshots of team members, technology categories and items, services, process steps,
  FAQ ids, navigation, section copy, hero copy, contact configuration and SEO copy; and
  the metadata / JSON-LD / robots / sitemap wiring. All unchanged after this redesign.
- `contact.test.ts` (14), `format-jsonld.test.ts` (7).
- Component tests (25): Header, SitePage, Technology-free Projects, TeamCarousel,
  ServiceExplorer, Accordion, ContactForm, configured contact.

## End-to-end (Playwright, Chromium, production build)

- `site.spec.ts`: structure, single H1, RTL, metadata, Open Graph, JSON-LD, robots.txt,
  sitemap.xml, every in-page link, desktop/mobile navigation, FAQ, service tabs, carousel
  (buttons, RTL keys, pager, swipe, no auto-rotation), contact form (no fake success),
  reduced-motion visibility.
- `responsive.spec.ts`: 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px — no
  horizontal overflow, no clipped controls, every target ≥ 24 px; desktop/hamburger
  switch; process is one row wide on desktop and five rows on mobile.
- `a11y.spec.ts`: axe-core with WCAG 2.0/2.1/2.2 A+AA tags on the home page, with a
  different FAQ item, service tab and team member open, in the form error state, and with
  the mobile menu open — **0 violations**. Skip link is the first tab stop.
- `redesign.spec.ts`: every stored team member, role and skill; every technology name in
  stored order; every service, process step and FAQ question; hero headline and CTAs;
  light/dark section rhythm and distinct surface colours; original logo file and local
  font in use; keyboard focus ring and hover state.

Two skips are intentional (desktop-only and mobile-only halves of the same navigation
test).

## Visual review (screenshots taken in a real Chromium)

Reviewed at 1440, 1024, 768, 390 and 320 px: hero, technologies, services, projects,
process, team, FAQ, contact, footer, and the mobile menu.

The redesign replaces the previous editorial composition: floating rounded header, split
hero with an editor-style window for the official symbol plus data-derived layer rows,
a 12-column technology mosaic, a services file tree with a browser-window panel, a bento
empty state for projects, a horizontal process timeline, a full-width team carousel card,
card-stack FAQ and a single rounded contact panel.

Fixed after visual review:

- uppercase section kicker contrast on dark sections (now uses the link accent);
- mobile-menu primary button flagged by axe while the menu faded in (opacity animation
  removed from the sheet);
- hero heading/word mask spacing and the below-the-fold hero index strip;
- `تیم` link target width below 24 px at 320 px;
- technology chips pushed to the card bottom, leaving a large empty gap;
- team card skill/list columns at tablet width and carousel pager wrapping on mobile;
- gaps in the horizontal process timeline between cards.

## Not verified

- Playwright needs system libraries that this VM cannot install (no root). The suite was
  run with those libraries downloaded and placed on `LD_LIBRARY_PATH`; on a normal machine
  `npx playwright install --with-deps chromium` is enough.
- No Firefox or Safari run, no real-device run, no Lighthouse run.
- No deployment. `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` are still empty, so
  the form honestly reports that no destination is configured.
