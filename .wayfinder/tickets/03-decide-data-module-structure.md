# Decide data.ts structure and src/data module layout

Parent: map.md
Type: wayfinder:grilling
Status: closed
Assignee: rakibulhasanbu@gmail.com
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

## Resolution

Decided and implemented (commit on `main`). Build green.

- **Layout:** per-domain files under `src/data/` (`types.ts`, `nav.ts`,
  `categories.ts`, `banners.ts`, `products.ts`, `testimonials.ts`, `blogs.ts`,
  `faq.ts`, `footer.ts`, `home.ts`) all re-exported from a single
  `src/data/data.ts` barrel. Import site-wide as `@/data/data`.
  `home-data.ts` deleted; its 10 importers repointed.
- **Product price:** store `price`, `originalPrice` (nullable) **and**
  `discount` (amount off, 0 when none) — all three.
- **Categories:** one `CATEGORIES` array with `type: "category" | "filter"` +
  `parentSlug` + `resultCount`, so every `/category/<slug>` URL resolves.
  Helper `getCategoryBySlug`; `getProductsByCategory` filters by tag path.
- **Rich text:** product `content` and blog `content` are TipTap/ProseMirror
  JSON (`TipTapContent | null`), rendered read-only by the new shared
  `src/components/shared/rich-text.tsx` (`RichText`, uses `@tiptap/html` +
  `@tiptap/starter-kit`, exported `richTextExtensions` shared with the scraper).
  Added deps: `@tiptap/core`, `@tiptap/starter-kit`, `@tiptap/html`,
  `jsdom` + `@types/jsdom` (dev, for the scraper's HTML→JSON step).
- **Structured (never TipTap):** product `specification` (`{item,quantity}[]`),
  `keywords` (`string[]`), `categories` tag path (`string[]`).
- **Identity:** numeric `id` + `slug`; slug is the route key. `Testimonial.role`
  dropped (not on source).
- **Scope:** types + layout + seed data done now. Actual full population is the
  new ticket "Build the scraper and populate the data layer".

