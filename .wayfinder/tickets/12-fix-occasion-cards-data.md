# Fix mis-scraped homepage "Shop by Occasion" cards

Parent: map.md
Type: wayfinder:task
Status: open
Assignee:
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
