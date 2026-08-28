# "Gift For Everyone" — arched cards with label bar, not bare circles

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 12-fix-occasion-cards-data.md

## Question

Found in the 2026-08-28 visual-parity pass (screenshot 6).

`src/components/home/sections/GiftForEveryone.tsx` (added this session) renders
each recipient as a **bare full circle** with the label floating underneath.

Live radianbd.com (screenshot 6):
- Each item is a **bordered white card** (thin `~#e5e0ec` border, radius ~16).
- The photo sits in an **arch** — fully rounded top, square bottom
  (`rounded-t-full` over a tall portrait), filling the card width.
- The label is a **centred bar inside the card, below the image**, dark text,
  its own row (not free-floating).
- ~6 cards visible per view on desktop; horizontal scroll with the existing
  round purple prev/next arrows (`#470063` fill, white chevron — note live
  arrows are solid purple, ours are `#e9d5ff`).
- Section heading `"Gift For Everyone"` + subtitle `"Surprise Your Loved Ones"`
  centred (already correct).

This is essentially the same card shape as `OccasionRelations.tsx` (arched
portrait) but smaller and with the label enclosed. Consider extracting a shared
`ArchCard` if it stays in sync; otherwise mirror the markup.

## Task

- Rebuild the card: bordered white container, `rounded-t-full` arched image,
  enclosed centred label bar.
- Match arrow style to live (solid `#470063`, white chevron).
- Keep all 11 `GIFT_FOR_CARDS` in the scroller; ~6 visible at `lg`.
- Keep `href` → `/category/${slug}`.

## Acceptance

- Side-by-side with screenshot 6: card border, arch, enclosed label, arrow
  colour all match.
- `pnpm typecheck` / `lint` (baseline 6) / `build` green; 0px horizontal
  overflow at 375 / 768 / 1024 / 1440; scroll works with keyboard + arrows.

## Resolution

`GiftForEveryone` card is now a `rounded-2xl border border-[#e5e0ec] bg-white`
container: `rounded-t-full` arched image (h-220/240) + enclosed centred label
row. Arrows recoloured to solid `#470063` / white chevron. All 11
`GIFT_FOR_CARDS` stay in the scroller (~5–6 visible at `lg`, w-200). Did not
extract a shared `ArchCard` — kept `OccasionRelations` markup separate for now.
typecheck / lint (6) / build green.
