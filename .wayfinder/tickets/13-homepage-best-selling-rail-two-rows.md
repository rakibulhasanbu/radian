# Homepage "Best Selling" rail — cap at two rows, rest behind "View All"

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 12-fix-occasion-cards-data.md

## Question

Found in the 2026-08-28 visual-parity pass (screenshot 5/6 review).

The homepage "Popular Products" section (`src/components/home/sections/ProductSection.tsx`,
rendered from `page.tsx` as `<ProductSection products={PRODUCTS} />`) dumps the
**entire** `PRODUCTS` array onto the homepage — hundreds of cards. The live
radianbd.com homepage shows only **two rows** and links the rest via **View All**.

## Task

- Feed the section from `PRODUCT_RAILS[0]` (`src/data/home.ts`) — title
  `"Best Selling Flowers & Gifts"`, `viewAllSlug: "best-selling"`,
  `productSlugs` (exactly 10 entries). Resolve slugs against `PRODUCTS`
  (see `getProductBySlug` / existing helpers in `src/data/`).
- Render at most 2 rows: the grid is `lg:grid-cols-5`, so slice to 10 items.
  Keep the responsive column counts as-is (2 / 3 / 4 / 5).
- Rename the heading from `"Popular Products"` to the rail title.
- "View All →" links to `/category/${viewAllSlug}` (currently points at
  `/products`, which is not a route — see the 16-route list in ticket 05).
- If a future rail has fewer than 10 slugs, show what resolves; don't pad.

## Acceptance

- Homepage shows 10 product cards in this section, 2 rows at `lg`.
- "View All" navigates to `/category/best-selling` and that page renders.
- `pnpm typecheck` / `lint` (baseline 6) / `build` / `check:data` green.
- Visual parity vs live at 1440 for this section.

## Resolution

`ProductSection` now takes `rail: ProductRail`, resolves `rail.productSlugs` via
`getProductBySlug`, `.slice(0, 10)`. Heading = `rail.title`, "View All" →
`/category/${rail.viewAllSlug}`. `page.tsx` passes `PRODUCT_RAILS[0]`
("Best Selling Flowers & Gifts", 10 slugs). typecheck / lint (6) / build /
check:data green.
