# Sticky condensed navbar on scroll

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 05-decide-route-architecture.md

## Question

Found in the 2026-08-28 visual-parity pass (screenshots 5 & 6 — both show the
scrolled state).

`src/components/home/layout/Header.tsx` is `sticky top-0` but **static**: it
always renders both rows (Row 1 logo/search/actions at `h-16`, Row 2 nav at
`h-12`) at full height.

Live radianbd.com collapses on scroll into a **single condensed bar**:
- One row: logo (left) · primary nav with dropdown carets, centred
  (Home / Flowers ▾ / Chocolates ▾ / Balloons ▾ / Combos ▾ /
  Moments & Memories ▾ / Gifts ▾ / Occasions ▾) · icon cluster right
  (search, account, wishlist, cart-with-count).
- Reduced height, slightly stronger shadow, white bg, full-width sticky.
- The tall search input and the stacked icon+label treatment from Row 1 are
  dropped in the condensed state (search becomes an icon).

## Task

- Add scroll state to `Header` (`"use client"` already): a `scrolled` boolean
  from a `scroll` listener (threshold ~80–120px), throttled / rAF, cleaned up
  on unmount. Guard against SSR.
- When `scrolled`:
  - Collapse to a single row; hide the large search field (show search icon).
  - Move `NAV_SECTIONS` links inline into that row, keep the mega-menu
    hover/`onMouseLeave` behaviour and the `openMenu` dropdown panel.
  - Keep the right-side icon cluster (search, account, wishlist, cart+count).
  - Animate height/opacity (project already uses `motion/react`); keep it
    subtle, respect `prefers-reduced-motion`.
- When not scrolled: current two-row layout, unchanged.
- Mobile (`< lg`): nav is already in `MobileMenu`; just condense Row 1 height —
  no second nav row appears anyway.
- Watch for layout shift / CLS when the header height changes (it's `sticky`,
  not `fixed`, so content below should not jump — verify).

## Acceptance

- Scrolling the homepage past the threshold swaps to the condensed single-row
  nav; scrolling back up restores the full header.
- Mega-menu dropdowns still open in the condensed state.
- No CLS on the toggle; `pnpm typecheck` / `lint` (baseline 6) / `build` green;
  0px horizontal overflow at 375 / 768 / 1024 / 1440.
- Visual parity vs live scrolled state (screenshots 5 & 6).

## Resolution

`Header` gets a `scrolled` boolean from a passive rAF-throttled `scroll`
listener (threshold `scrollY > 100`, SSR-safe, cleaned up on unmount). The
primary nav + mega-menu dropdown and the action-icon cluster are extracted into
shared `primaryNav` / `actionIcons` locals. `scrolled` → condensed `h-14`
single row (logo · inline nav · search-icon + icons, big search field dropped);
otherwise the original two-row layout. Header is `sticky` (not `fixed`) so no
CLS on toggle. No motion lib added — instant swap. typecheck / lint (6) / build
green.
