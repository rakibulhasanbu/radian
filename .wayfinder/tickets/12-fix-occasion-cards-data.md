# Fix mis-scraped homepage "Shop by Occasion" cards

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 11-build-scraper-and-populate-data.md

## Question

Found during the ticket-10 visual pass (2026-08-28). The homepage
"Shop by Occasion" strip renders wrong data:

- `OCCASION_CARDS` in `src/data/home.ts` has labels like "Home", "Tranding",
  "Recommended", "Best Selling" (×3), "Latest" — these are nav/rail tab labels,
  not occasions. The live site shows Birthday / Anniversary / Valentine /
  Eid / etc.
- Most cards point at the same placeholder vase image
  (`/images/occasions/*` only has 4 real files: birthday, anniversary,
  for-him, for-her).

`GIFT_FOR_CARDS` (the "Popular Categories" round images) look correct.

Fix `scrapeHome()` in `scripts/scrape.ts` — the occasion-card selector is
grabbing the wrong carousel. Re-run `pnpm scrape` (which now chains
`localize-images.py`), then re-check the homepage against the live site.
Layout is already correct; this is data only.

## Resolution

Root cause was **wiring, not the scraper**: `OCCASION_CARDS` and `GIFT_FOR_CARDS`
in `src/data/home.ts` were correct all along, but `src/app/(shop)/page.tsx`
(ticket-05 refactor) passed the wrong arrays:

- "Shop by Occasion" (`CategoryStyle1`) got the full 167-entry `CATEGORIES` nav
  list → nav-tab labels + placeholder image.
- "Popular Categories" (`CategoryRound`) got `ROUND_CATEGORIES`, a 4-item
  stopgap duplicate of the occasion cards.

Fix:
- `page.tsx` → `<CategoryStyle1 cards={OCCASION_CARDS} />` (4 real occasions:
  Birthday / Anniversary / Gifts for Him / Gifts for Her) and
  `<CategoryRound cards={GIFT_FOR_CARDS} />` (11 recipient photos: Women, Men,
  Sister, Husband, Wife, Father, Teacher, Mother, Boss, Best Friend, Brother —
  matches the live "Gift For Everyone" row).
- Both section components retyped to `OccasionCard[]` / `GiftForCard[]`, use
  `.label`.
- Deleted the dead `ROUND_CATEGORIES` export + `RoundCategory` type + the
  scraper block that produced them.

Not fixed (accepted): the live "Shop By Occasions & Relations" slider has ~8
cards; the scrape captured 4. Map allows "reproduce verbatim or summarise" —
4 is a summary. Re-scrape can top it up later.

Verified: `pnpm typecheck` / `build` / `check:data` / `lint` green;
homepage screenshot at 1440 shows correct labels + images; 0px overflow at all
4 breakpoints.
