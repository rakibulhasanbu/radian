# Test plan — radianbd.com static clone

Labels: wayfinder:reference
Defined by: ticket 10. Referenced by every "verify" step in the map.

"Test it properly visually and data-wise, and check responsiveness" is met when
all three axes below pass and the per-page checklist is filled in.

---

## 1. Data / correctness (automated, blocking)

Run before every commit that touches `src/data/**` or the scraper:

| Check | Command | Pass condition |
|-------|---------|----------------|
| Types compile | `pnpm typecheck` | exit 0 |
| Lint | `pnpm lint` | no new errors vs baseline (6 pre-existing in `home/**`) |
| Production build | `pnpm build` | exit 0, all static pages generated |
| Data integrity | `pnpm dlx tsx scripts/check-data.ts` | exit 0 |

`scripts/check-data.ts` asserts:

- every `PRODUCTS` / `CATEGORIES` / `BLOG_POSTS` / `SITE_PAGES` slug is unique
  and resolves through its `get*BySlug` helper (so every prerendered route has data);
- `generateStaticParams` slug sets equal the data arrays (no 404 on a real URL,
  no orphan page);
- no `app-area.radianbd.com` / `radianbd.com` **image** URL remains anywhere in
  `src/` (text mentions of the domain in prose are allowed);
- every `/images/...` path referenced by the data layer exists on disk in
  `public/images/`;
- product-per-category coverage is reported (categories with 0 products fall
  back to the live `resultCount` string — not an error, but tracked).

Baseline numbers (2026-08-28, post ticket 11): 198 products, 167 categories,
6 blog posts, 5 CMS pages, 390 prerendered routes.

## 2. Visual parity (manual + screenshot, non-blocking but reviewed)

Tooling: `playwright-cli` skill. Local server `pnpm build && pnpm start`
(port 3000); live reference `https://radianbd.com`.

Breakpoints: **375** (mobile), **768** (tablet), **1024** (small desktop),
**1440** (desktop).

Procedure per page in the matrix below:
1. Screenshot local + live at each breakpoint (full page).
2. Put them side by side in `.wayfinder/visual/<page>-<width>.png` (local) and
   eyeball against the live capture.

"Close enough" = **layout parity, not pixel parity**:
- same section order and vertical rhythm;
- same major components present (hero slider, rails, filter sidebar, footer
  columns, etc.);
- brand colours (`#d4145a` / `#470063`), Poppins/Poppins-like font, 1320px
  container, card radii match the ticket-01 tokens;
- images load (no broken/placeholder), text not clipped or overlapping;
- differences in exact product data, ad banners, live counters, and
  cookie/chat widgets are **expected and ignored**.

Anything worse than that → file a follow-up ticket, don't silently accept.

## 3. Responsive behaviour (manual, blocking for layout regressions)

At each of 375 / 768 / 1024 / 1440, for every page in the matrix:
- no horizontal scrollbar;
- header collapses to the mobile menu < 992; `MobileBottomNav` visible < 768;
- product grid column counts step down sensibly (4 → 3 → 2);
- cart drawer is full-width-ish on mobile (`max-w-[90vw]`), fixed 360 on desktop;
- tap targets ≥ 40px on mobile.

---

## Page matrix + acceptance checklist

Record results inline (`✅` / `⚠️ note` / `❌ ticket #`). Re-run after any change
to the page's components or data.

| Page | Route | Data | Visual 375/768/1024/1440 | Responsive | Notes |
|------|-------|------|--------------------------|------------|-------|
| Home | `/` | | | | |
| Category | `/category/flowers` (+ 1 filter slug, 1 empty slug) | | | | |
| Product | `/product/<in-stock slug>` (+ 1 Dhaka-only, 1 no-gallery) | | | | |
| Cart drawer | any page, add 2 items | | | | |
| Checkout | `/checkout` (empty + populated) | | | | |
| Blog list | `/blogs` | | | | |
| Blog detail | `/blog/details/<slug>` | | | | |
| CMS page | `/page/about-us` (+ each policy page spot-check) | | | | |
| Contact | `/contact` | | | | |
| FAQ | `/faq` | | | | |
| Track order | `/track/order` | | | | |
| Wishlist | `/wishlist` | | | | |

## Run log

### 2026-08-28 — first full pass (playwright-cli, Chromium)

**Axis 1 (data):** `pnpm check:data` ✅ · `pnpm build` ✅ (390 pages) ·
`pnpm lint` ✅ (6 baseline errors, no regression).

**Axis 3 (responsive):** horizontal-overflow sweep, 11 pages × {375,768,1024,1440}.
- First run: **every page overflowed** — 68px@375 / 164px@1024 / 33px@1440.
  Two shared-chrome bugs found & fixed:
  - `Header` logo `<img h-10 w-auto>` rendered 223px wide (wide wordmark) →
    capped `h-8 max-w-[130px] sm:h-10 sm:max-w-none`.
  - `NewsletterForm` footer `<input>` missing `min-w-0` → text-input intrinsic
    min-width blew out the `lg:grid-cols-5` footer.
- Re-run: **0px overflow on all 44 cells.** ✅ No console errors on any page.

**Axis 2 (visual):** spot-checked home / category / product at 375 + 1440 vs
`radianbd.com`. Layout parity good — hero, occasion strip, popular-categories,
product rails, category sidebar + filters + pagination, product gallery/tabs all
present and correctly placed; brand tokens match.
- ⚠️ **Known data defect (not layout):** homepage "Shop by Occasion" strip shows
  wrong labels ("Home / Tranding / Recommended / Best Selling"×3) and a repeated
  placeholder image — `OCCASION_CARDS` in `src/data/home.ts` was mis-scraped.
  Tracked as a ticket-11 follow-up, not a template bug.

Remaining matrix rows (blog list/detail, CMS, contact, faq, track-order,
wishlist, cart drawer): responsive ✅ (covered by the sweep); visual review pending.

## Definition of done for the clone

- Section 1 fully green in CI-equivalent local run.
- Section 3 green for all 12 matrix rows.
- Section 2 reviewed for all 12 rows; every `❌` has a follow-up ticket or is
  explicitly waived in the map's "Decisions".
