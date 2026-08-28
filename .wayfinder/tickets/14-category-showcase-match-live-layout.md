# "Shop By Category" showcase — match the live layout

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 12-fix-occasion-cards-data.md

## Question

Found in the 2026-08-28 visual-parity pass (screenshot 5).

The current `src/components/home/sections/CategoryShowcase.tsx` (added this
session, fed by `CATEGORY_SHOWCASE` in `src/data/home.ts`) is a rough first
pass and does not match the live radianbd.com block.

Live layout (screenshot 5):
- One **outer light-grey rounded panel** (`~#f5f3f7`, radius ~30) wrapping all
  four cards with generous inner padding.
- Four **white** cards, 2×2 on desktop, subtle shadow, **no purple ring**.
- The category image **bleeds to the card's top and bottom edges** (full card
  height, ~45% width) — not inset with equal padding on all sides.
- **Image side alternates by row**: row 1 (Flower, Chocolate) = image on the
  **left**; row 2 (Combos, Moments & Memories) = image on the **right**.
- Heading is a plain bold dark label; sub-links are a plain vertical list
  (no chevron bullets on the live site — plain text links, hover underline).
- Mobile: single column, image on top, links below.

Data defects in `CATEGORY_SHOWCASE`:
- Combos → `"Gift Hampers"` currently renders fine here, but the live site
  leaks `"Gift Hampers/a>"` (broken anchor in their CMS). Keep our label clean
  as `"Gift Hampers"`, slug `gift-hampers`.
- Flower links on live are: Love & Affection, Box/Bag Flowers, Luxury Flowers,
  Basket Arrangements, Artificial Flowers. Reconcile our list + slugs against
  `src/data/categories.ts` (`love-affection`, `boxed-flowers`, `Luxury-Flowers`,
  `Basket-Arrangements`, `Artificial-Flowers`).
- Verify every `links[].slug` resolves in `CATEGORIES` (ticket-10 `check:data`
  slug-resolution rule).

## Task

- Rework `CategoryShowcase.tsx` to the layout above: outer panel, edge-bleed
  image, row-alternating image side, plain link list.
- Fix/verify `CATEGORY_SHOWCASE` labels + slugs; all resolve.
- Drop the chevron bullets (or keep only if the live block actually has them —
  it does not in screenshot 5).
- Remove the now-unused `sections/BannerGrid.tsx` and `sections/CategoryList.tsx`
  if nothing else imports them (grep first), or note why they stay.

## Acceptance

- Side-by-side with screenshot 5: panel, card colour, image bleed, and
  alternating image side all match.
- `check:data` passes (all showcase sub-links resolve).
- `pnpm typecheck` / `lint` (baseline 6) / `build` green; 0px horizontal
  overflow at 375 / 768 / 1024 / 1440.

## Resolution

`CategoryShowcase` rebuilt: one `rounded-[30px] bg-[#f5f3f7]` panel wrapping a
2×2 grid of white `shadow-sm` cards; image is `sm:self-stretch` edge-bleed at
44% width, side toggled by `index < 2` (`sm:order-first` / `sm:order-last`);
plain hover-underline link list, chevrons dropped. `CATEGORY_SHOWCASE` Flower
links reordered to match live ("Box/Bag Flowers" → `boxed-flowers`); all
sub-link slugs verified against `CATEGORIES` (check:data green). Deleted unused
`sections/BannerGrid.tsx` + `sections/CategoryList.tsx`. Mobile = stacked
image-on-top. typecheck / lint (6) / build green.
