# Inventory radianbd.com pages, sections, and design tokens

Parent: map.md
Type: wayfinder:research
Status: closed
Assignee:
Blocked-by:

## Question

Produce a complete catalogue of the live site needed to clone it faithfully:

1. Every distinct page type and its URL pattern (home, `/category/<slug>`,
   product detail — confirm the real URL pattern —, cart, checkout, track order,
   about, contact, blog list, blog detail, each policy page, sign-in, wishlist).
2. For the homepage and each template page: exact top-to-bottom section order,
   and per section what content/layout it uses.
3. Header + mega-menu structure (all categories and submenu items), footer
   columns and links, announcement bar, mobile bottom nav, mobile drawer.
4. Design tokens: colour palette (hex), font families + weights, base spacing
   scale, border radius, shadow usage, container max-width, responsive
   breakpoints where layout visibly changes.
5. Product-card anatomy and category-page controls (filters, sort options,
   per-page counts, pagination text).

Deliver as a markdown doc on a `research/inventory-pages-and-design-tokens`
branch; leave a context pointer here.

## Resolution

Answered in full. See research doc:
`.wayfinder/research/01-inventory-pages-and-design-tokens.md`

Branch: `research/inventory-pages-and-design-tokens` (not merged to main).

Highlights:
- Product detail URL confirmed: `/product/<slug>`. Categories: `/category/<Slug>`
  with `?page=N` and `?filter_sort_by=`. Cart is an offcanvas drawer (no `/cart`
  page). Checkout requires auth. CMS pages under `/page/<slug>`; blog details
  `/blog/details/<slug><id>`; order tracking `/track/order`.
- Homepage section order: hero slider → Featured Categories → round category row
  → Best Selling products → Shop By Occasions & Relations → banner grid → Gift
  For Everyone → testimonials → Latest Blogs → SEO content block → footer.
- Design tokens (from `variable-colors.css`): primary `#000`, secondary/brand
  `#d4145a`, teal `#00baa3`, success `#34be82`, bg `#f5f5f5`, title `#222831`.
  Font: Poppins (100–900). Container max-width 1320px. Radius 4/8/16/24/30px.
  Section rhythm `padding: 40px 0`. Breakpoints 576/768/992/1200/1320.
- Category controls: sort (Default/Latest/Oldest/Price asc/desc), per-page
  16/20/24/36, "Showing 1-16 of N results", numbered pagination, sidebar filters
  (subcategory, price range, brands, product flag).
