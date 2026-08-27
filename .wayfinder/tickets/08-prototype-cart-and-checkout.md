# Prototype the cart and checkout pages

Parent: map.md
Type: wayfinder:prototype
Status: open
Assignee:
Blocked-by: 03-decide-data-module-structure.md, 05-decide-route-architecture.md

## Question

Note (from ticket 01): the live site has **no `/cart` page** — cart is the
offcanvas drawer already built as `src/components/home/layout/CartSidebar.tsx`.
`/checkout` on the live site is auth-gated (redirects logged-out users home).

So decide and build:
- Whether to flesh out the existing cart drawer (line items with image, name,
  qty, price, remove; subtotal; "proceed to checkout") vs also add a standalone
  `/cart` page the live site lacks.
- A static `/checkout` page (auth gating is out of scope): recipient, address,
  delivery date/slot, payment-method radios, order summary, place-order button.
- Whether cart state is real (redux-persist, shared with the drawer) or
  visual-only with seeded items.

Link the running pages as the asset.
