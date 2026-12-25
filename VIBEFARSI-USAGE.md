# VibeFarsi Usage — POLYX

Every VibeFarsi resource installed for this redesign is listed below with the
section that uses it. Registry source: `https://vibefarsi.ir/r`. Installation
was done with the official CLI (`npx vibefarsi add … --no-install`).

| Section | VibeFarsi resource | Official URL | Category | Install command | Files | Customizations |
|---|---|---|---|---|---|---|
| Header / footer brand | (official brand SVG) | — | custom | — | `components/brand-mark.tsx` | Custom, because the official mark must be inlined unmodified. |
| Hero | `blocks/hero` | https://vibefarsi.ir/blocks/hero | Block | `npx vibefarsi add blocks/hero` | `components/blocks/hero.tsx`, `components/ui/badge.tsx`, `components/ui/button.tsx` | Removed the avatar social-proof row (no verified clients). Added `children` slot for the system-map diagram, `note` line, anchor CTAs with `buttonClass`, violet tokens. |
| Hero background | `backgrounds/grid` | https://vibefarsi.ir/backgrounds/grid | Background | `npx vibefarsi add backgrounds/grid` | `components/backgrounds/grid.tsx` | None (uses `--foreground` token). |
| Hero / page ambience | `backgrounds/aurora` | https://vibefarsi.ir/backgrounds/aurora | Background | `npx vibefarsi add backgrounds/aurora` | `components/backgrounds/aurora.tsx`, keyframes in `app/globals.css` | Blobs recolored to the violet `--accent` / `--fg` tokens; RTL logical insets. |
| Scroll reveal | `animations/reveal` | https://vibefarsi.ir/animations/reveal | Animation | `npx vibefarsi add animations/reveal` | `components/animations/reveal.tsx` | None. Used in hero, approach, services, tech stack, support, contact. |
| Service cards | `animations/spotlight-card` | https://vibefarsi.ir/animations/spotlight-card | Animation | `npx vibefarsi add animations/spotlight-card` | `components/animations/spotlight-card.tsx` | Recolored glow to violet `rgb(167 139 250 / 16%)`; no own border/background so POLYX `.card` stays in control. |
| Process panel, contact form | `animations/border-beam` | https://vibefarsi.ir/animations/border-beam | Animation | `npx vibefarsi add animations/border-beam` | `components/animations/border-beam.tsx`, `@property`/`@keyframes` in `app/globals.css` | Default beam color violet; radius matched to POLYX cards; hidden under reduced motion. |
| CTAs, form submit, status links | `components/button` | https://vibefarsi.ir/components/button | Component | `npx vibefarsi add components/button` | `components/ui/button.tsx` | Variants mapped to `.btn` / `.btn-primary` / `.btn-ghost`; added `buttonClass()` so anchors share the look; pill radius. |
| Section labels, hero badge | `components/badge` | https://vibefarsi.ir/components/badge | Component | `npx vibefarsi add components/badge` | `components/ui/badge.tsx` | Pill style with violet brand variant; used through `components/section-label.tsx`. |
| Contact form fields | `components/input` | https://vibefarsi.ir/components/input | Component | `npx vibefarsi add components/input` | `components/ui/input.tsx` | Field classes rewritten to POLYX field tokens; kept `Input`, `Label`, `Field`; added `hintId` for `aria-describedby`. |
| Contact message | `components/textarea` | https://vibefarsi.ir/components/textarea | Component | `npx vibefarsi add components/textarea` | `components/ui/textarea.tsx` | POLYX field tokens; kept auto-resize and Persian counter. |
| Contact project type | `components/select` | https://vibefarsi.ir/components/select | Component | `npx vibefarsi add components/select` | `components/ui/select.tsx` | POLYX field tokens; native select preserved. |
| FAQ | `blocks/faq` + `components/accordion` | https://vibefarsi.ir/blocks/faq | Block + Component | `npx vibefarsi add blocks/faq` | `components/blocks/faq.tsx`, `components/ui/accordion.tsx` | Adapted to POLYX section label, violet accordion surface, and `Faq` wrapper in `components/faq.tsx`. |
| Approach principles | `blocks/features` | https://vibefarsi.ir/blocks/features | Block | `npx vibefarsi add blocks/features` | `components/blocks/features.tsx` | POLYX `.card` + icon tile; added `columns` 1–4 and `description`; used in `components/intro.tsx`. |
| Team | `blocks/team` + `components/avatar` | https://vibefarsi.ir/blocks/team | Block + Component | `npx vibefarsi add blocks/team` | `components/blocks/team.tsx`, `components/ui/avatar.tsx` | Three-column cards, verified skills as chips, monogram `Avatar` instead of photos, GitHub links, no invented bios. |
| Shared helpers | `lib/utils` | https://vibefarsi.ir/components (utility lib) | Lib | `npx vibefarsi add lib/utils` | `lib/utils.ts` | None. `cn` and `fa` are used by installed components and by `workflow.tsx` / `contact-form.tsx`. |
| Token bridge | `themes/graphite` (reference only) | https://vibefarsi.ir/templates | Theme | not installed | `app/globals.css` (`@theme`) | Not applied as a theme: POLYX keeps its violet palette. Only the token names the components expect are mapped to POLYX tokens. |

## Researched but not used

| Resource | URL | Why not used |
|---|---|---|
| `blocks/contact` | https://vibefarsi.ir/blocks/contact | Its info card expects phone/address/hours and a server-side submit handler. POLYX has no phone or address and the form must compose a Gmail URL client-side, so the section was kept custom and only the field components were reused. |
| `blocks/steps` | https://vibefarsi.ir/blocks/steps | The POLYX process section is an interactive step panel with keyboard support; the static dashed-line block could not carry that behaviour. `BorderBeam` and the existing visuals were kept. |
| `templates/*` | https://vibefarsi.ir/templates | No template matched a Persian studio single-page site without replacing working sections or inventing content. |
| statistics/`counter` | https://vibefarsi.ir/animations/counter | POLYX has no verified numbers to show; counters would fabricate metrics. |
| testimonials / `logo-cloud` blocks | https://vibefarsi.ir/blocks | No verified customers or testimonials exist. |

## Verification

- `grep` confirms every installed file except the token reference is imported
  by a section component (see the table above).
- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- The production HTML contains the FAQ accordion panel ids, and the built CSS
  contains the aurora and beam keyframes. A live browser pass was not possible
  in this environment (no Chrome installed).
