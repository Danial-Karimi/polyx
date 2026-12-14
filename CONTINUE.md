# CONTINUE — current state

The NestJS-inspired visual redesign is complete and verified. Do not restart it.

## Verified in this workspace

1. `npm install` — lockfile present.
2. `npm run lint`, `npm run typecheck`, `npm test` (83 tests), `npm run build` — all pass.
3. `npm run test:e2e` on the production build — 70 passed, 2 intentional skips.
4. `node scripts/contrast.mjs` — 26/26 pairs meet WCAG 2.2 AA.
5. Visual review at 1440, 1024, 768, 390 and 320 px.

## Unchanged and locked by tests

- Official logo files and font files (SHA-256 in `tests/unit/preservation.test.ts`).
- All data in `src/content/` and the SEO implementation.
- Existing interactions: navigation, mobile menu, service tabs, FAQ accordion, team carousel, contact form.

## Open items for POLYX (not code work)

- Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` before deploy.
- Replace the reverse logo lockup with the brand designer's official file when supplied.
- Add real projects with real screenshots (`src/content/projects.ts`).

## Next steps if more work is requested

- Change code, then run `npm run check` and `npm run build && npm run test:e2e`.
- Playwright needs system libraries on a clean VM: `npx playwright install --with-deps chromium`.
- Rebuild the deliverable ZIP after any change (exclude `node_modules`, `.next`, `.qa`, `test-results`).
