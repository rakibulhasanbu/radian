# Prototype the cart and checkout pages

Parent: map.md
Type: wayfinder:prototype
Status: open
Assignee:
Blocked-by: 03-decide-data-module-structure.md, 05-decide-route-architecture.md

## Question

Build rough `/cart` and `/checkout` pages matching the live layout: cart line
items (image, name, qty, price, remove), order summary / subtotal / delivery,
promo code, "proceed to checkout"; checkout form (recipient, address, delivery
date/slot, payment method radios, place order). Decide whether cart state is
real (redux-persist, shared with the existing `CartSidebar`) or visual-only with
seeded items. Link the running pages as the asset.
