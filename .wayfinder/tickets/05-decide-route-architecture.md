# Decide page/route architecture for the template pages

Parent: map.md
Type: wayfinder:grilling
Status: open
Assignee: rakibulhasanbu@gmail.com
Blocked-by: 01-inventory-pages-and-design-tokens.md

## Question

Given the page inventory from ticket 01, decide the App Router structure:

- Routes and dynamic segments: `/category/[slug]`, `/product/[slug]` (confirm
  real pattern), `/cart`, `/checkout`, `/blog`, `/blog/[slug]`, `/about`,
  `/contact`, `/track-order`, `/wishlist`, policy pages.
- Shared layout: where Header/Footer/MobileBottomNav/FloatingButtons live
  (root layout vs a `(shop)` group) so the existing home layout is reused.
- Server vs client components per route; `generateStaticParams` from the data
  arrays.
- What each template renders and which existing `src/components/home/**` parts
  are shared vs new.
