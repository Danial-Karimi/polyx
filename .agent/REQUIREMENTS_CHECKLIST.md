# REQUIREMENTS_CHECKLIST

Legend: **V** = implemented and verified by an executed check. **I** = implemented, verification limited or not executed. **N** = not done / not possible in the sandbox.

## Design
- V Distinctive identity (facet motif, mark-as-blueprint hero), reviewed in screenshots
- V Blue palette; no green (token test + contrast script)
- V Supplied logo (official SVGs; derived reverse lockup flagged); supplied font loaded in Chromium
- V Consistent token system; refined, reduced-motion-safe motion
- I Premium/non-generic judgement is subjective; reviewed at 1440/390/320 only

## Content
- V Persian copy; RTL (`lang=fa dir=rtl`, RTL carousel keys/swipe)
- V Centralized content; no fabricated facts (placeholders); missing data handled (empty projects, null email/social/roles)

## Nine parts
- V 01 Header + hero · V 02 Technologies · V 03 Services · V 04 Projects (empty state) · V 05 Process · V 06 Team carousel · V 07 FAQ · V 08 Contact · V 09 Footer

## Engineering
- I Next.js / React / TypeScript source written; **not compiled by Next** (N: `next build`)
- V Component architecture; frontend-only; no fake success in form

## Responsive
- V No horizontal overflow at 10 widths (Chromium); V mobile menu/touch swipe; I visual review partial; N real devices, Firefox, WebKit

## Quality
- I SEO (metadata/OG/JSON-LD/robots/sitemap written; assertions only in unrun e2e)
- I Accessibility: V contrast, targets, labels, keyboard, reduced motion; N axe, screen readers
- N Performance/CWV not measured
- V 37 pure unit tests, 93+8 browser checks executed; N Vitest DOM (24), Playwright Test (29), ESLint, real tsc, `next build`

## Documentation
- V README (Persian) · V TEST_REPORT · V PROJECT_STATE · V CONTINUE · V HANDOFF

## Delivery
- I ZIP built and inspected · N lockfile · N build before packaging · V no secrets (`.env.example` only)

Project is **not** marked complete: items marked N remain.
