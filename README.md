# POLYX — Website

The official single-page website for **POLYX**, a software engineering and artificial
intelligence studio. The site is written in Persian (RTL), built with Next.js,
self-hosted Estedad typography and a violet dark design system. Interaction
primitives come from VibeFarsi (see `VIBEFARSI-USAGE.md`).

- Website: https://polyxteam.ir
- Email: polyxco@gmail.com

## Overview

The page guides a visitor from "what is POLYX?" to starting a conversation:

1. **Hero** — what POLYX is and what it engineers.
2. **Approach** — how POLYX thinks about software: understand the problem first,
   then engineer the system.
3. **Capabilities** — four service pillars (software engineering, AI & data,
   product & experience, mobile & infrastructure).
4. **Process** — the five-step working framework.
5. **Technology** — the company's technology ecosystem, grouped by area.
6. **Team** — the three verified team members with verified roles and skills.
7. **Contact** — a form that prepares an email in Gmail (no backend).
8. **FAQ** — four questions answered from verified information.

Only verified company and team information is used. There are no invented clients,
projects, testimonials, statistics, prices, or social accounts.

## Technology stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16.5 (App Router) | Static rendering, built-in metadata routes, zero-JS by default |
| UI | React 19.3 + TypeScript 5.9 (strict) | Typed content model and components |
| Styling | Tailwind CSS 4.3 (CSS-first `@theme`) + a small component layer | Tokens in one place, logical properties for RTL |
| Icons | `lucide-react` | Single icon set, 1.5–2 px stroke |
| UI primitives | VibeFarsi (button, badge, input, textarea, select, accordion, blocks, animations, backgrounds) | Persian RTL, installed via `npx vibefarsi add` and adapted to POLYX tokens |
| Font | Estedad variable (Arabic + Latin subsets), self-hosted | The preferred Persian typeface, no external font requests |
| Assets | `sharp` (dev only) | Generates `og.png`, `apple-icon.png` and `icon.svg` from official brand files |

No animation library, no UI kit, no backend, no database, and no analytics.
Client-side JavaScript is limited to two components: the header (mobile menu) and
the contact form.

## Requirements

- Node.js 20.9 or newer (tested on Node 26 / Bun 1.4)
- npm (or Bun)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Other scripts

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run og          # regenerate public/og.png, app/apple-icon.png, app/icon.svg
```

## Project structure

```text
app/
  layout.tsx          Root layout: lang/dir, metadata, viewport, font preload, JSON-LD
  page.tsx            Single-page composition
  globals.css         Font faces, design tokens, base styles, component layer
  icon.svg            Favicon (official POLYX symbol)
  apple-icon.png      Touch icon (generated)
  robots.ts           /robots.txt
  sitemap.ts          /sitemap.xml
components/
  ui/                 VibeFarsi primitives adapted to POLYX (button, badge, input, textarea, select, accordion, avatar)
  blocks/             VibeFarsi blocks adapted to POLYX (hero, features, team, faq)
  animations/         VibeFarsi reveal, spotlight-card, border-beam
  backgrounds/        VibeFarsi grid, aurora
  site-header.tsx     Sticky header + accessible mobile menu (client)
  hero.tsx            Hero copy and CTAs
  hero-diagram.tsx    Inline SVG "system map" diagram
  intro.tsx           Approach section
  services.tsx        Capability panels
  service-glyphs.tsx  Four custom stroke icons
  approach.tsx        Five-step process
  tech-stack.tsx      Technology ecosystem
  team.tsx            Team members
  contact.tsx         Contact section shell
  contact-form.tsx    Validated form, Gmail compose + mailto (client)
  faq.tsx             Native details/summary FAQ
  site-footer.tsx     Footer
  brand-mark.tsx      Official POLYX symbol + text wordmark
  section-label.tsx   Section marker
lib/
  utils.ts            VibeFarsi helpers (cn, fa)
  site.ts             Site constants and navigation
  content.ts          All Persian content (services, process, stack, team, FAQ)
  contact.ts          Validation, email subject/body, Gmail and mailto URL builders
  structured-data.ts  Organization + WebSite JSON-LD (verified data only)
public/
  brand/              Official logo SVG files (unmodified)
  fonts/              Estedad variable woff2 subsets
  og.png              1200×630 social image
scripts/
  make-og.mjs         Brand asset generator
```

## Brand assets

The four official files in `public/brand/` are kept unmodified:

- `POLYX_01_symbol_master.svg`
- `POLYX_02_symbol_black.svg`
- `POLYX_03_symbol_white.svg`
- `POLYX_04_lockup_horizontal.svg`

The site header and footer use the official symbol inlined from
`POLYX_02_symbol_black.svg` plus a temporary Latin text wordmark ("POLYX") set in
Estedad, because the supplied horizontal lockup uses a black wordmark intended for
light backgrounds. The favicon and `og.png` use the official files directly
(`og.png` places the unmodified lockup on a light panel).

**Replacing the wordmark later:** edit `Logo` in `components/brand-mark.tsx`. To
use an official vector wordmark, add a dark-background lockup SVG to
`public/brand/` and render it in place of the text span.

## Fonts

Estedad is stored locally in `public/fonts/` and declared with `@font-face` in
`app/globals.css`:

- `estedad-arabic-wght-normal.woff2` (weight 100–900, Arabic + Persian range)
- `estedad-latin-wght-normal.woff2` (weight 100–900, Latin range)

Source package: `@fontsource-variable/estedad@5.3.1` (SIL Open Font License 1.1).
The font files come from https://github.com/fontsource/font-files (package
`@fontsource-variable/estedad`). To update the font, download the package, replace
the two files and keep the `unicode-range` values in `globals.css` unchanged.

No Google Fonts request is made at runtime.

## Contact form

The form never sends or stores data:

1. Fields are validated on the client (on blur, and on submit with an error
   summary).
2. On a valid submit, the page builds a Gmail compose URL:
   `https://mail.google.com/mail/?view=cm&fs=1&to=…&su=…&body=…`
   using `URLSearchParams`, and opens it in a new tab.
3. A status panel explains that the prepared email still has to be sent by the
   user, and offers "Open Gmail again" plus a `mailto:` fallback.
4. If the browser blocks the popup, the panel says so and shows the link buttons
   instead.

## SEO

- `metadataBase` and canonical URL: `https://polyxteam.ir`
- Persian title, meta description, Open Graph and Twitter card metadata
- `app/robots.ts` and `app/sitemap.ts`
- `Organization` and `WebSite` JSON-LD with verified team members only
- `lang="fa"`, `dir="rtl"`, `color-scheme: dark`, `theme-color: #050a18`

## Documentation

- `DESIGN.md` — design system
- `PROJECT_STATE.md` — status, decisions, limitations
- `REQUIREMENTS_CHECKLIST.md` — requirement-by-requirement checklist
- `VIBEFARSI-USAGE.md` — every VibeFarsi resource, where it is used and what changed
