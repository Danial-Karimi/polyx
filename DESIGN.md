# POLYX — Design System

This document is the source of truth for the visual language of the POLYX website.

## 1. Visual direction

**Violet blueprint.** The official POLYX symbol is built from 45° cuts and
rounded tiles. That geometry stays the visual anchor while the palette moves
to a deep near-black violet with a single purple accent (`#a78bfa`).

- Deep violet-black surfaces in three steps (bg, surface, raised) plus a
  violet-tinted section band (`section-gradient`).
- One chromatic accent: violet. Emerald is reserved for small status marks;
  danger red only for validation errors.
- Hairline borders, restrained inner highlights, a soft violet aurora in the
  hero. No rainbow gradients, no particles, no glassmorphism.
- VibeFarsi components provide the interaction layer; POLYX tokens keep the
  brand identity (see `VIBEFARSI-USAGE.md`).

## 2. Color palette

Defined as Tailwind v4 theme tokens in `app/globals.css`. Components use tokens
(`bg-surface`, `text-muted`, `border-line`, …), not raw hex values.

| Token | Hex | Role |
|---|---|---|
| `bg` | `#070510` | Page background (near-black violet) |
| `bg-soft` | `#0b0817` | Field interiors, footer, alternating panels |
| `surface` | `#100c1e` | Card / panel interior |
| `raised` | `#17122b` | Raised slabs, chips on panels |
| `line` | `#2a2344` | Hairline borders and dividers (decorative) |
| `line-strong` | `#6b5ca8` | Ghost button borders, link underlines (3.2–3.6:1 on surfaces) |
| `field` | `#7a6bb8` | Form control borders (3.69–4.45:1) |
| `fg` | `#f6f3ff` | Primary text |
| `muted` | `#b7afd1` | Body copy on dark surfaces |
| `subtle` | `#938aad` | Captions, helper text |
| `accent` | `#a78bfa` | Primary button fill, links, markers, diagram highlights |
| `accent-strong` | `#d8ccff` | Hover text, focus ring, emphasis on accent surfaces |
| `accent-ink` | `#0c0718` | Text on `accent` / `accent-strong` |
| `emerald` | `#6ee7b7` | Success/status marks only |
| `danger` | `#ff9c9c` | Validation errors |

Measured WCAG contrast ratios:

| Pair | Ratio |
|---|---|
| `fg` on `bg` / `surface` / `raised` | 18.48 / 17.54 / 16.57 |
| `muted` on `bg` / `surface` / `raised` | 9.70 / 9.21 / 8.69 |
| `subtle` on `bg` / `surface` / `raised` | 6.24 / 5.93 / 5.60 |
| `accent` on `bg` / `surface` | 7.43 / 7.06 |
| `accent-ink` on `accent` | 7.29 |
| `danger` on `bg` / `surface` | 10.10 / 9.59 |
| Focus ring `accent-strong` on `bg` | 13.49 |

## 3. Typography

- Estedad variable (Arabic + Latin subsets), self-hosted in `public/fonts/`,
  preloaded, `font-display: swap`, no external requests.
- Body 1rem, line-height 1.9; headings line-height 1.45–1.55; labels 1.5.
- `letter-spacing: 0` on Persian (base layer). Latin-only brand text may use
  spacing; Persian never does.
- No uppercase on Persian, no fake bold or italic.
- Digits in copy and step labels use Persian numerals via `fa()`.

## 4. Shape and depth

- Panels: 1.5rem radius, hairline violet border, inner top highlight, deep
  soft shadow. Hover lifts 3px and brightens the border.
- Controls: pill buttons (`rounded-full`), 0.875rem form fields.
- Icons: `lucide-react` only, 16–20px, stroke matching text weight. Directional
  arrow points left in RTL (`ArrowLeft`).
- Motion: 160–320ms color/transform feedback; VibeFarsi `Reveal` (fade + rise,
  once), `SpotlightCard` pointer glow, `BorderBeam` on active panels,
  `AuroraBackground` 14–16s drift. All disabled under `prefers-reduced-motion`.
- `transition: all` is never used.

## 5. Layout

- Max content width 75rem, inline padding `clamp(1.25rem, 4vw, 2.5rem)`.
- Breakpoints: 480 (`xs`), 640, 768, 1024, 1280. Mobile-first.
- 12-column grids on desktop; cards stack on phones; `overflow-x: clip` on body.
- Section order: Hero → Approach → Services → Technology → Process → Support →
  Team → Contact → FAQ.

## 6. RTL rules

- `<html lang="fa" dir="rtl">`; all copy in Persian with Persian punctuation
  (`،` `؛` `؟` `…` `«»`) and ZWNJ in compound words.
- Logical properties only: `ms/me`, `ps/pe`, `start/end`, `border-s`, `text-start`.
- Technology names, emails, GitHub names and the wordmark stay Latin with
  `lang="en"` / `translate="no"`; email inputs use `dir="ltr"`.
- Mobile menu is a native `<dialog>` with focus containment and Escape close.

## 7. Accessibility

- Skip link to `#main`; one `h1`; strict `h2` → `h3` order.
- Visible `:focus-visible` outline (2px `accent-strong`, 3px offset).
- FAQ accordion uses `aria-expanded` / `aria-controls`; process tabs use
  `aria-current="step"` and arrow/Home/End keys.
- Contact form: visible labels, required markers, `autocomplete`, semantic
  types, validation on blur and submit, inline errors linked by
  `aria-describedby`, `aria-invalid`, error summary with `role="alert"` that
  receives focus, and recovery links.
- Decorative graphics hidden from assistive tech; hero diagram exposed as an
  accessible `role="img"`.

## 8. VibeFarsi token bridge

Installed VibeFarsi components read token names (`background`, `foreground`,
`card`, `border`, `input`, `ring`, `brand`, `primary`, `muted-foreground`, …).
These names are mapped to POLYX tokens in `@theme` in `app/globals.css`.
Names that collide with POLYX tokens (`muted`, `accent`, `field`, `line`)
remain POLYX-owned, so `text-muted` stays readable body copy.
