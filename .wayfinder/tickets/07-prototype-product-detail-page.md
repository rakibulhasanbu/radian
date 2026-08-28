# Prototype the product detail page template

Parent: map.md
Type: wayfinder:prototype
Status: resolved
Assignee: wayfinder
Blocked-by: 03-decide-data-module-structure.md, 05-decide-route-architecture.md

## Question

Build a rough product detail page from the confirmed URL pattern (ticket 01):
image gallery, title, price / original price / discount, rating + review count,
"Dhaka City Only" flag, quantity selector, add-to-cart / buy-now, delivery-date
picker, gift message/card options, description tabs, related-products rail,
breadcrumb. Wire to a product record. Decide interactivity depth. Link the
running page as the asset.

## Resolution

Built and implemented. `pnpm build` green.

- `/product/[slug]` (server page) renders breadcrumb, title, price /
  original price / discount ("Save ৳N") badge, rating + review count,
  "Dhaka City Only" flag, short description.
- New client islands under `src/components/shop/`:
  - `product-gallery.tsx` — thumbnail strip + active image switcher over
    `product.images`.
  - `product-purchase.tsx` — quantity stepper, Add-to-Cart (wired to the
    persisted `cart` slice via `add-to-cart-button.tsx`, opens the cart
    drawer), plus "Order on WhatsApp" / "Call for order" links matching the
    live site.
  - `product-tabs.tsx` — Specification (structured table) / Description
    (TipTap `<RichText>`) / Customer Reviews (empty state) tabs.
- Related-products rail: `getProductsByCategory(product.categories[0])` minus
  self, first 5, reusing `ProductCard`.
- **Interactivity depth**: add-to-cart mutates redux-persist state; delivery-date
  picker and gift-message/card options were dropped (no data model; live site's
  are order-flow fields out of scope per map).
