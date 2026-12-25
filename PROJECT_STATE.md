# POLYX Website — Project State

Last updated: 2026-12-25

## Status

The site is a static Next.js single page with a redesigned **violet dark**
design system and VibeFarsi components for the interaction layer. Persian copy
was audited and rewritten across every section. Type check, lint and production
build pass.

## Completed in this redesign

- **Design system** — violet palette (`bg #070510`, `accent #a78bfa`), measured
  WCAG contrast, VibeFarsi token bridge, violet ambience and gradients.
- **VibeFarsi integration** — 16 resources installed with the CLI and adapted
  to POLYX tokens (see `VIBEFARSI-USAGE.md`): hero block, features block, team
  block, FAQ block, accordion, button, badge, input, textarea, select, avatar,
  grid background, aurora background, reveal, spotlight card, border beam.
- **Persian copy** — hero, approach, services (5), technology, process (5
  steps), support (3 cards), team, contact, FAQ (5), footer, meta description
  and form messages rewritten in a consistent formal-but-human register. No
  invented clients, numbers, testimonials or achievements.
- **SEO** — metadata, canonical, OG/Twitter, Organization + WebSite + FAQPage
  JSON-LD in `fa-IR`, `og.png` regenerated in violet, favicon/touch icon.
- **Accessibility** — preserved skip link, dialog mobile menu, accordion
  `aria-expanded`, process keyboard navigation, form validation and error
  summary. `prefers-reduced-motion` covers the new aurora/beam/reveal motion.
- **Docs** — `DESIGN.md`, `VIBEFARSI-USAGE.md`, this file, `README.md`.

## Verification performed

| Check | Result |
|---|---|
| `npm install` | Pass (360 packages) |
| `npm run typecheck` | Pass (0 errors) |
| `npm run lint` | Pass (0 errors, 0 warnings) |
| `npm run build` | Pass; all routes static (`/`, `/_not-found`, `/icon.svg`, `/apple-icon.png`, `/robots.txt`, `/sitemap.xml`) |
| `npm start` + `curl /` | 200; hero text, FAQ accordion ids and new sections present |
| `/robots.txt`, `/sitemap.xml`, `/og.png` | 200 |
| Contrast | Recomputed for the violet palette; all text pairs ≥ 4.5:1, field borders ≥ 3.2:1 |
| Persian lint | No Arabic ي/ك or banned bureaucratic phrases in source |

## Not verified

- **No browser pass.** Chrome is not installed in this environment, so
  desktop/mobile layout, RTL rendering, hover/focus states and the mobile
  dialog were not viewed in a real browser. Check at 1440px and 390px.
- **No automated accessibility audit** (axe/Lighthouse) was run.
- **Gmail compose window** was not opened end-to-end; the URL builders are
  unchanged and type-checked.

## Key decisions

1. Next.js 16 App Router, static output; client JS only in the header, contact
   form, workflow, and the VibeFarsi client components (Reveal, SpotlightCard,
   Accordion, Textarea).
2. Contact has no backend; it composes a Gmail URL client-side and never claims
   to send or store data.
3. Estedad stays self-hosted with `@font-face`; no external font request.
4. VibeFarsi components were installed into `components/ui`, `components/blocks`,
   `components/animations`, `components/backgrounds` and adapted in place.
   `blocks/contact`, `blocks/steps`, templates and counters were rejected with
   reasons in `VIBEFARSI-USAGE.md`.
5. Brand assets in `public/brand/` stay unmodified; dark header/footer use the
   official symbol plus a text wordmark.
