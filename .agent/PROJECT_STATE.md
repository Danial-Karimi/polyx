# PROJECT_STATE

## Identity
POLYX one-page website: Next.js (App Router) + React + TypeScript, plain CSS design tokens, no backend. Root: `polyx-website/`.

## Overall status
**Source-complete; NOT build-verified.** Phases 1-6, 8, 9 done. Phase 7 partially done. Phase 10 done with caveats (no lockfile).
Reason: the sandbox had no network, so `npm install`, `next build`, ESLint, Vitest, Playwright Test and axe-core could not run.

## Phase log
| Phase | Status | Notes |
|---|---|---|
| 1 Audit | Done | No repo supplied (greenfield). Logos: 4 SVGs; lockup wordmark is black. Font: Yekan Bakh Regular only, no arrow glyphs |
| 2 Design system | Done | `src/styles/tokens.css`; blue palette; 45° "facet" panel; single weight font |
| 3 Architecture | Done | `src/content/*` + `src/types/content.ts`; components split layout/sections/ui/interaction |
| 4 Implementation | Done | All 9 parts (header+hero, 7 sections, footer) |
| 5 Responsive | Partial | 10 widths checked automatically in Chromium; visual review at 1440, 390, 320 only |
| 6 SEO/a11y/perf | Done in code; unverified in Next | metadata, OG, JSON-LD, robots, sitemap written; contrast math verified; no Lighthouse |
| 7 Automated testing | Partial | Browser harness 93/93 + 8/8; pure tests 37/37 (shim); contrast 19/19; stub tsc ok. NOT run: Vitest DOM (24), Playwright Test (29), axe, ESLint, real tsc |
| 8 Design review | Done | Screenshots reviewed; 10 defects fixed (TEST_REPORT §6) |
| 9 Documentation | Done | README.md (Persian, 28 topics), TEST_REPORT.md, HANDOFF.md, CONTINUE.md |
| 10 Package | Done with caveat | `POLYX-website-deploy.zip` built and inspected; no lockfile |

## Key design decisions
- Hero = the POLYX mark as an engineering drawing (official facet paths, white; blue construction layer).
- Chamfered `.facet` panels echo the mark's 45° cut; no rounded-card grid, no blobs.
- Services = tab explorer (not 3 identical cards). Process = RTL horizontal timeline / vertical on mobile. Team = transform carousel with RTL-aware swipe/keys.
- Missing facts are placeholders, never invented. Email/socials/projects empty by design.
- Derived reverse lockup (fills swapped) because supplied lockup is black-on-transparent.

## Relevant paths
`src/content/*`, `src/components/**`, `src/styles/*`, `src/lib/contact.ts`, `src/app/layout.tsx`, `tests/**`, `scripts/harness/*`, `scripts/contrast.mjs`.

## Blockers
No network in the sandbox (no npm registry).

## Tests already executed
See TEST_REPORT.md §2-§5.

## Next exact action
Follow CONTINUE.md step 1: `npm install`, commit lockfile, then `npm run check`.
