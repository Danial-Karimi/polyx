# TEST_REPORT

Honest record of what was executed, what was not, and why. Nothing here is estimated or assumed.

## 0. Headline

| Item | Status |
|---|---|
| `npm install` / `package-lock.json` | **Not executed.** The sandbox has no network access to the npm registry. There is no lockfile in this archive. |
| `next build` (production build) | **Not executed.** Next.js could not be installed. |
| ESLint, real `tsc`, Vitest, Playwright Test, axe-core | **Not executed.** None of these packages could be installed. |
| Browser checks of the real components in Chromium | **Executed: 93/93 passed** (local harness, not Next.js; see §2). |
| Contact form with a configured email | **Executed: 8/8 passed** (harness build with an address set). |
| Pure-logic unit tests | **Executed: 37/37 passed**, under a minimal local runner, **not Vitest** (see §3). |
| WCAG contrast of all token pairs | **Executed: 19/19 meet thresholds** (`scripts/contrast.mjs`). |
| Type check of own code against permissive stubs | **Executed: exit 0** (limited; see §5). |

The site is therefore **verified as rendered and interactive in a real browser, but not verified as a Next.js build.** Run `npm install && npm run check && npm run build && npm run test:e2e` before relying on it. Do not treat the archive name as proof of deployability.

## 1. Environment limitation (exact)

- Node 22.23.5, npm 10.9.9. `npm ping` to the registry failed (network disabled for the shell); allowed hosts did not include a working route for resolving packages.
- Available locally: global `react`/`react-dom` 19.2.8, `typescript` 6.0.3, `playwright` 1.63 with Chromium, `esbuild`, `sharp`. Not available: `next`, `vitest`, `@playwright/test`, `@axe-core/playwright`, `eslint*`, `@types/react`, `jsdom`, `@testing-library/*`.
- No repository was supplied, so the "inspect the existing repo" step was a no-op; the project was created from scratch. Dependency ranges in `package.json` (`next ^15.1.0`, `react ^19.0.0`, …) were chosen from knowledge, **not verified against the registry**.

## 2. Browser harness (executed, 93/93)

**What it is.** `scripts/harness/build.mjs` bundles the real `SitePage` and all components with esbuild (aliasing `next/image` to a plain `<img>`), renders them with `react-dom/server` (`renderToString`), serves the HTML plus the real CSS and the supplied Yekan Bakh woff2 over a local HTTP server, and hydrates with `hydrateRoot` in Chromium. `scripts/harness/verify.mjs` drives it with Playwright. `onRecoverableError` is routed to the console so hydration mismatches would be reported.

**What it does not cover.** Anything Next-specific: `next/font` output, `<head>` metadata, `robots.txt`/`sitemap.xml` routes, `next/image` behaviour, the production bundle, route handling.

| Group | Passed | Checks |
|---|---|---|
| responsive | 10/10 | No horizontal overflow at 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px (document width and per-element overflow outside clipping ancestors) |
| console | 12/12 | No console errors or warnings (incl. hydration) at each of the 10 widths, during desktop interactions and the mobile flow |
| a11y | 12/12 | Interactive targets ≥ 24 px (WCAG 2.2 AA 2.5.8) at each width; skip link first tab stop, visible on focus, reaches `#main` |
| structure | 8/8 | 8 `<section>`s present, header and footer present, each section labelled by an existing heading, exactly one H1, no skipped heading levels, `lang=fa dir=rtl`, one `<main>` and labelled navs, no broken in-page anchors, all images have alt |
| header | 1/1 | Desktop: hamburger hidden, inline nav visible |
| typography | 1/1 | Yekan Bakh loaded; `font-synthesis: none` |
| faq | 8/8 | Default-open item, click expand/collapse, collapsed height 0, ArrowDown/End focus movement, Space toggle, labelled regions |
| services | 4/4 | One tabpanel visible, click switch, ArrowDown, Home |
| carousel | 13/13 | Start state with inert/aria-hidden slides; next, previous, wrap-around; RTL ArrowLeft = next and ArrowRight = previous; pager and `aria-current`; mouse-drag swipe both ways; vertical drag ignored; no auto-rotation over 2 s; placeholders shown; touch-pointer swipe on mobile |
| nav | 4/4 | Active link follows scroll; sliding indicator visible; link click lands under the fixed header; header fixed and gains scrolled state |
| contact | 10/10 | Empty submit gives 4 errors, focus on first invalid field, `aria-invalid`/`aria-describedby`; errors update live; valid + no email: states destination missing and nothing sent; no success wording; content retained; copy button offered; no mailto link or social links when unset |
| mobile-menu | 6/6 | Toggle state, open (main made inert), Escape closes and restores focus, link click closes and scrolls, body scroll unlocked |
| process | 1/1 | All five steps reveal after real scrolling (390 px) |
| motion | 2/2 | `prefers-reduced-motion`: no hidden reveal content; hero mark fully drawn |
| no-js | 1/1 | Server HTML contains hero, 7 FAQ items, process steps (opaque) and 3 team slides with JavaScript disabled |

**Email-configured variant (8/8, `verify-email.mjs`):** mailto link in contact area and footer, no "not configured" text, submit offers a draft (not a save), status says a draft opened and nothing is sent yet, no success claim, content retained, page stays on site, no console errors. Opening the mail client itself could not be observed in headless Chromium; the `mailto:` URL is covered by the unit tests.

**Viewports.** Chromium only, emulated widths (heights 800/900). The 10 widths were checked automatically. Screenshots were **visually reviewed** at 1440 (hero and every section), 390 (hero, process, team) and 320 (contact, team); other widths were verified by the automated checks only. No real devices, no Firefox or Safari/WebKit.

## 3. Pure-logic unit tests (executed, 37/37, not under Vitest)

`tests/unit/contact.test.ts` (14), `format-jsonld.test.ts` (7), `content.test.ts` (16) were run by `scripts/harness/run-pure-tests.mjs`, which bundles the real test files and substitutes a ~40-line `describe/it/expect` shim for `vitest` (matchers: `toBe`, `toEqual`, `toBeNull`, `toBeTruthy`, `toContain`, `toHaveLength`, `toBeGreaterThan`, `toBeLessThan`, `toMatch`, `.not`). They are written in Vitest syntax and should pass unchanged under Vitest, but that has **not been confirmed**.

They cover: contact validation, project-type allow-list, email/length rules, mailto construction, header-injection resistance, `no-destination` vs `draft` vs `invalid`, Persian digit conversion, JSON-LD (no invented facts; `<` escaping), navigation/service/process/team/FAQ/project/technology data integrity, exact team names, no numeric promises in FAQ, https-only links, no green-dominant token colour, no undefined CSS custom properties, no letter-spacing.

## 4. Written but NOT executed

| Suite | Definitions | Why not run |
|---|---|---|
| `tests/unit/components/*.test.tsx` (Vitest + Testing Library + jsdom): Accordion 3, ContactForm 4, Header 3, Projects 3, ServiceExplorer 2, SitePage 3, TeamCarousel 5, configured-contact 1 | 24 | `vitest`, `jsdom`, `@testing-library/*` not installable. Equivalent behaviour was checked in the real browser harness (§2), but these files themselves have never been run and may contain mistakes. |
| `tests/e2e/site.spec.ts` (12), `responsive.spec.ts` (12 incl. a 10-width loop), `a11y.spec.ts` (5) on `desktop-chromium` and `mobile-chromium` projects | 29 per project | `@playwright/test`, `@axe-core/playwright` and a Next production server are unavailable. |

The metadata, JSON-LD, `robots.txt`, `sitemap.xml` and axe assertions exist **only** in these unexecuted specs.

## 5. Static analysis (limited)

`tsc` 6.0.3 was run over `src/**` and `tests/unit/*.ts` with `strict` and `noUncheckedIndexedAccess`, using permissive stand-ins for third-party types (`react`, `next`, `next/image`, `next/font/local`, `vitest`) in `/home/claude/tscheck` (not shipped). Exit 0. This checks my own content contracts, imports/exports, `lib/` logic and prop types between my components. It does **not** check JSX attribute types, event types or Next's types, so real `npm run typecheck` may report issues (see §7). ESLint was not run.

## 6. Defects found by this testing and fixed

1. Footer links 23 px tall (below 24 px target size) → padding and min width added. 2. Section anchors landed ~136 px down because `scroll-padding-top` and `scroll-margin-top` stacked → removed one. 3. Hamburger visible on desktop because `.icon-btn` overrode `display: none` (found by visual review; assertion added). 4. Contact button read "بررسی و ذخیره‌ی پیام" ("review and save"), implying saving → now "بررسی پیام". 5. Latin names (`dir=ltr` on a block) mis-aligned in team and technology cards → wrapped in `<bdi>`. 6. Process outcomes misaligned across columns → flex column with auto margin. 7. Four identical dashed "empty" boxes in technologies → compact slots and one shared note. 8. Skip link made robustly clipped instead of translated off-screen. 9. `React.ReactNode` global namespace reference → explicit type import; HeroVisual CSS-variable typing made standard. 10. Harness-only issues (file:// root-relative assets; false-positive CSS-variable test for variables set inline from TSX) were corrected in the harness/test, not the site.

## 7. Most likely first-run issues on a real install

- `package.json` ranges unverified; `eslint-config-next` flat-config via `FlatCompat` should be checked against the installed major.
- Strict React 19 types: `Button` prop-union narrowing, `IconButton` forwarding `ref` through `ComponentPropsWithRef`, `inert` attribute typing, ref callbacks in `ServiceExplorer`.
- ESLint rules from `next/typescript` (unused destructured props in `Button`, which are consumed with `void`).
- `next/font/local` option `adjustFontFallback: false` and the `fallback` list.
- Vitest: jsdom lacks `inert`, `matchMedia`, `IntersectionObserver` (stubbed in `vitest.setup.ts`), `document.fonts` (guarded).
- Core Web Vitals and Lighthouse have **not** been measured. LCP is expected to be the hero heading (text, font `swap`); this is a design intent, not a measurement.

## 8. Reproducing the local checks

```bash
export ESBUILD_PATH=<path to esbuild> HARNESS_NODE_PATH=<dir containing react, react-dom> \
       PLAYWRIGHT_PATH=<path to playwright> PLAYWRIGHT_BROWSERS_PATH=<browsers dir> NODE_PATH=$HARNESS_NODE_PATH
node scripts/harness/build.mjs && node scripts/harness/verify.mjs          # 93 browser checks
NEXT_PUBLIC_CONTACT_EMAIL=hello@polyx.example node scripts/harness/build.mjs && node scripts/harness/verify-email.mjs
node scripts/harness/run-pure-tests.mjs                                    # 37 pure tests
node scripts/contrast.mjs                                                  # 19 contrast pairs
```
