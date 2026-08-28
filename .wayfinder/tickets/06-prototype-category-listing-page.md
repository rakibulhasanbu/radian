# Prototype the category listing page template

Parent: map.md
Type: wayfinder:prototype
Status: resolved
Assignee: wayfinder
Blocked-by: 03-decide-data-module-structure.md, 05-decide-route-architecture.md

## Question

Build a rough `/category/[slug]` page to react to: breadcrumb, page heading,
sidebar filters (subcategory checkboxes, price range slider, brand, product
flag), sort dropdown, per-page count, product grid using the existing
`ProductCard`, pagination with "Showing X-Y of N results" text. Wire it to the
products array filtered by category slug. Decide how much filter/sort/pagination
is actually interactive vs visual. Link the running page as the asset.

## Resolution

Built and implemented. `pnpm build` green (390 pages), lint clean for new files.

- `/category/[slug]` (server page) resolves via `getCategoryBySlug` +
  `getProductsByCategory`, passes products, child categories
  (`CATEGORIES` where `parentSlug === category.slug && type === "category"`),
  and a total count into the new client island
  `src/components/shop/category-browser.tsx`.
- **Interactive**: sort dropdown (default / latest / oldest / price asc / desc),
  per-page count (16/20/24/36), numbered pagination, price-range cap
  (max-price number input), "Showing X-Y of N results" text — all client-side
  over the in-memory product array with `useMemo`.
- **Visual only**: brand / product-flag filters were dropped (no such fields in
  the data layer); subcategory list renders as navigation links, not checkboxes.
- Grid reuses the existing `ProductCard`.
