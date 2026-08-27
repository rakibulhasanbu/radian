# Decide data.ts structure and src/data module layout

Parent: map.md
Type: wayfinder:grilling
Status: open
Assignee:
Blocked-by: 02-catalogue-data-shapes-and-scrape-sources.md

## Question

Given the entity catalogue from ticket 02, decide:

- One `src/data/data.ts` barrel vs per-domain files (`categories.ts`,
  `products.ts`, `blogs.ts`, ...) re-exported from `data.ts`. (User asked for
  "data.ts file as an array" — reconcile with practicality.)
- The exact TypeScript type for each entity and the array shape.
- How "every category URL works" is modelled: products carry a category slug;
  category pages filter the products array. Confirm.
- How the existing `src/data/home-data.ts` folds into the new structure.
- Naming convention linking data records to downloaded asset files (ticket 04).
