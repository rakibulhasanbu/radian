# Sticky floating cart tab ("N Items")

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 08-prototype-cart-and-checkout.md

## Question

Found in the 2026-08-28 visual-parity pass (screenshots 5 & 6).

The live radianbd.com pins a **purple vertical tab to the right edge of the
viewport**, mid-height: a shopping-bag icon above a `"<N> Items"` label
(`"0 Items"` when empty), brand purple `#470063` background, white text,
rounded on the left corners only. Clicking it opens the cart drawer. Our
clone has no such element.

## Task

- New component `src/components/home/ui/CartTab.tsx` (`"use client"`):
  - `position: fixed`, right edge, vertically centred (`top-1/2 -translate-y-1/2`),
    `z` below modals but above page content.
  - Bag icon (`lucide-react` `ShoppingBag`) + `"{count} Items"` label.
  - Brand purple `#470063` bg, white text, `rounded-l-xl`, soft shadow.
  - `onClick` → open cart drawer.
- Wire in `src/components/home/layout/ShopShell.tsx` alongside `<FloatingButtons />`:
  read `cartCount` (already computed there via `selectCartCount`), dispatch
  `openCart()`.
- Hide on small screens if it collides with `MobileBottomNav` /
  `FloatingButtons` (`hidden md:flex`) — confirm against live mobile behaviour.
- Respect the existing `ScrollToTop` / `FloatingButtons` stacking so nothing
  overlaps at the bottom-right.

## Acceptance

- Tab visible on every `(shop)` page at `md+`, vertically centred on the right
  edge, does not overlap the chat FAB or scroll-to-top.
- Label updates live when items are added/removed (redux-persist `cart` slice).
- Click opens the cart drawer.
- `pnpm typecheck` / `lint` (baseline 6) / `build` green; 0px horizontal overflow
  at all four breakpoints.

## Resolution

New `src/components/home/ui/CartTab.tsx` — `fixed right-0 top-1/2` purple
`rounded-l-xl` tab, `ShoppingBag` + `"{count} Items"`, `hidden md:flex` so it
doesn't collide with `MobileBottomNav`/`FloatingButtons`. Wired in `ShopShell`
with the existing `cartCount` selector + `openCart()` dispatch. typecheck /
lint (6) / build green.
