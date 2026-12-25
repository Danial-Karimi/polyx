# POLYX Website — Requirements Checklist

Legend: `[x]` done and verified · `[ ]` not done or not verified.

## Redesign pass (2026-12-25)

### Skills
- [x] Inspected `.claude/skills` and `.agents/skills`; no root `AGENTS.md`/`CLAUDE.md` existed; `docs/ui-craft-rules.md` read
- [x] `persian-ui-copy` loaded and applied to every button, label, error, empty and status string
- [x] `persian-rtl-ui` loaded; logical classes only, `letter-spacing: 0`, Persian digits, LTR fields for email
- [x] `persian-seo` loaded; metadata, `fa-IR`, JSON-LD, sitemap, robots reviewed
- [x] `persian-writing` loaded; copy rewritten in formal-but-human register, no em dashes in Persian UI text
- [x] `ui-craft-rules` applied (tokens, 4px spacing, 44px targets, motion limits)

### VibeFarsi
- [x] Researched components, blocks, animations, backgrounds, templates via registry (`vibefarsi list`, item JSON + source)
- [x] Installed with the official CLI and inspected source before integration
- [x] 16 resources adapted and used in the page (see `VIBEFARSI-USAGE.md`)
- [x] Rejected resources documented with reasons
- [x] `VIBEFARSI-USAGE.md` maintained

### Content
- [x] All Persian sections rewritten (hero, approach, services, tech, process, support, team, contact, FAQ, footer, metadata, form messages)
- [x] POLYX presented as a software and AI product studio
- [x] No invented achievements, clients, testimonials or completed products
- [x] One consistent register and terminology

### Design
- [x] Premium dark identity preserved, purple-oriented palette applied
- [x] Single accent token; token colors only in components; no blue leftovers
- [x] Purple og.png, icons regenerated
- [x] Motion limited to named patterns; reduced-motion covers new motion

### Verification
- [x] `npm run typecheck` — pass
- [x] `npm run lint` — pass
- [x] `npm run build` — pass, static routes
- [x] Production server returns 200 for `/`, `/robots.txt`, `/sitemap.xml`, `/og.png`
- [x] Contrast recomputed for the new palette
- [ ] Desktop/mobile browser pass — not run (no Chrome in environment)
- [ ] Automated axe/Lighthouse audit — not run
- [ ] Real Gmail send — not applicable (no backend)

## Earlier pass (kept for reference)

- [x] Original single-page build, verified fields/team/tech lists, contact form logic, structure, docs.
- Details of the earlier verification remain in git history (`PROJECT_STATE.md`).
