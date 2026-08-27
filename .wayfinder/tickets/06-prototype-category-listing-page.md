# Prototype the category listing page template

Parent: map.md
Type: wayfinder:prototype
Status: open
Assignee:
Blocked-by: 03-decide-data-module-structure.md, 05-decide-route-architecture.md

## Question

Build a rough `/category/[slug]` page to react to: breadcrumb, page heading,
sidebar filters (subcategory checkboxes, price range slider, brand, product
flag), sort dropdown, per-page count, product grid using the existing
`ProductCard`, pagination with "Showing X-Y of N results" text. Wire it to the
products array filtered by category slug. Decide how much filter/sort/pagination
is actually interactive vs visual. Link the running page as the asset.
