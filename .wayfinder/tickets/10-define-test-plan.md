# Define the test plan (visual, data, responsive)

Parent: map.md
Type: wayfinder:grilling
Status: closed
Assignee: wayfinder
Blocked-by: 01-inventory-pages-and-design-tokens.md, 05-decide-route-architecture.md

## Question

Decide how "test it properly visually and data-wise, and check responsiveness"
is met and accepted:

- Tooling: `playwright-cli` skill for screenshots/responsive runs. Breakpoints
  to check (e.g. 375, 768, 1024, 1440).
- Visual: side-by-side screenshots vs the live site per page; what counts as
  "close enough".
- Data: assertions that every category slug resolves, product counts match,
  no broken images, no remote URLs left, types compile.
- Per-page acceptance checklist and where results are recorded.

This ticket defines the plan; execution tickets for running it graduate from the
fog once the template pages exist.

## Resolution

Test plan written to **`.wayfinder/test-plan.md`** (label `wayfinder:reference`),
three axes with acceptance criteria:

1. **Data / correctness (automated, blocking)** — `pnpm typecheck`, `pnpm lint`
   (against the 6 pre-existing baseline errors), `pnpm build`, and a new
   **`pnpm check:data`** (`scripts/check-data.ts`) that asserts: unique+resolving
   slugs for PRODUCTS/CATEGORIES/BLOG_POSTS/SITE_PAGES, `generateStaticParams`
   parity, zero remote CDN image URLs in `src/data`, every `/images/...` path
   present on disk, per-category product coverage report. Baseline numbers
   recorded (198 products / 167 categories / 6 blogs / 5 CMS / 390 routes).
2. **Visual parity (manual + `playwright-cli`)** — breakpoints 375/768/1024/1440,
   side-by-side local vs `radianbd.com`, "close enough" = layout/section/token
   parity not pixels; captures in `.wayfinder/visual/`.
3. **Responsive (manual, blocking)** — no h-scroll, header/menu/bottom-nav
   breakpoints, grid column stepping, cart drawer sizing, tap targets.

Plus a 12-row **page matrix + acceptance checklist** and a "definition of done
for the clone". Execution of axes 2–3 is manual follow-up work once someone runs
it; axis 1 is wired and currently green.

Current run (2026-08-28): `pnpm check:data` ✓, `pnpm build` ✓.
