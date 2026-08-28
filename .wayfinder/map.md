# Clone radianbd.com as a static, data-driven site

Labels: wayfinder:map
Tracker: local-markdown (no issue tracker configured; run `/setup-matt-pocock-skills` to change)

## Destination

A running local clone of radianbd.com covering the homepage plus one real
template each for: category listing, product detail, cart, checkout, and the
static pages (about, contact, blog list/detail, policy pages, track order).
Every image is downloaded into `src/assets/images` (no remote URLs). All content
lives in typed arrays in `src/data` (`data.ts` and/or per-domain files). Every
category/product URL renders from that data. The result is verified three ways:
visual parity vs the live site, data completeness/correctness, and responsive
behaviour across mobile/tablet/desktop breakpoints.

## Notes

- **Execution is in-map** (overrides wayfinder's plan-only default): tickets
  produce real code, downloaded assets, populated data, and test results.
- Domain: Next.js 16 (App Router, Turbopack), React 19, Tailwind v4, shadcn,
  swiper, redux-toolkit + redux-persist, framer-motion. Brand tokens already in
  `src/app/globals.css` (`--radian-primary: #470063`, `--radian-secondary: #ce43ec`).
- Prior session already built the homepage: `src/components/home/**`
  (Header, Footer, MobileMenu, CartSidebar, all sections, ProductCard) and a
  partial `src/data/home-data.ts` pointing at `app-area.radianbd.com` CDN URLs.
  Build is green; only `/` and `/auth/*` routes exist.
- Skills every session should consult: `frontend-design`, `design-taste-frontend`,
  `playwright-cli` (for the visual/responsive testing tickets).
- Live site is reachable (HTTP 200). URL patterns confirmed in ticket 01.

## Decisions so far

<!-- one line per closed ticket, then zoom the link for detail -->

- [Map host, build vs plan, page scope, data source](map.md#charting): local-markdown map; execute in-map; template pages (data-driven, every category URL works); scrape real content + assets from the live site.
- [Inventory radianbd.com pages, sections, and design tokens](tickets/01-inventory-pages-and-design-tokens.md): getCommerce SaaS storefront, Poppins font. URLs — product `/product/<slug>`, category `/category/<Slug>?page=N&filter_sort_by=`, cart is an offcanvas drawer (no `/cart` page), `/checkout` is auth-gated, CMS `/page/<slug>` (about-us, privacy-policy, terms-conditions, shipping-policy, return-refund-policy), `/contact`, `/faq`, blog list `/blogs` + detail `/blog/details/<slug><id>`, `/track/order`. Homepage section order + design tokens (brand `#d4145a`, container 1320px, radius 4/8/16/24/30, section padding 40px 0, breakpoints 576/768/992/1200/1320) in the research doc.
- [Catalogue radianbd.com data shapes and scrape sources](tickets/02-catalogue-data-shapes-and-scrape-sources.md): static HTML scrape only (no API); seed from `sitemap.xml` (393 URLs — 201 products, ~25 real categories among 167 category/filter URLs, 6 blog posts). Structured sources: per-product JSON-LD + inline GA4 `dataLayer items[]`. 12 entities + nav tree + rails specified with field types & sample records. Scrape the full catalogue. `home-data.ts` needs extra Product fields + new models (nav tree, FAQ, footer, occasion/gift cards).
- [Decide data.ts structure and src/data module layout](tickets/03-decide-data-module-structure.md): per-domain files under `src/data/` re-exported from a `data.ts` barrel (import `@/data/data`); `home-data.ts` deleted. Product stores `price` + `originalPrice` + `discount`. One `CATEGORIES` array with `type:"category"|"filter"` so every `/category/<slug>` resolves. Rich prose (product & blog `content`) is TipTap JSON rendered read-only via new `<RichText>` (`src/components/shared/rich-text.tsx`); spec/keywords/tags stay structured arrays. `id`+`slug` identity, `Testimonial.role` dropped. Types + seed data landed; build green. Full population split out to [Build the scraper and populate the data layer](tickets/11-build-scraper-and-populate-data.md).
- [Build the scraper and populate the data layer](tickets/11-build-scraper-and-populate-data.md): `scripts/scrape.ts` (cheerio + jsdom, cached in `.scrape-cache/`, run `pnpm dlx tsx scripts/scrape.ts`). Regenerated `src/data/*` from the live site — 198 products (JSON-LD + GA4 + spec + Product Details → TipTap JSON), 167 categories, full 8-section nav tree, 6 blogs (bodies → TipTap), 11 testimonials, 14 FAQs, banners/cards/rails. `src/data/_image-manifest.json` = 647 CDN URLs → proposed local paths (feeds ticket 04). `footer.ts` left as research-derived; product ratings all 0 (none live).
- [Decide page/route architecture for the template pages](tickets/05-decide-route-architecture.md): `(shop)` route group + `layout.tsx` → client `ShopShell` for all chrome; 16 routes mirror the live URLs; server-first pages import `@/data/data` + `generateStaticParams` (390 pages prerendered), interactivity in client islands. Home refactored to a server page, `HomePageClient` deleted. New redux `ui` + `cart` slices (cart persisted). `/my/*` + `/login` out of scope. Implemented; build green. `category`/`product`/`blog` pages are real first passes; `checkout`/`track-order`/`wishlist` static shells; `page/[slug]` titles-only pending ticket 09.

- [Decide static pages scope and content source](tickets/09-decide-static-pages-scope.md): CMS pages (`/page/*`, 5) scraped verbatim → TipTap JSON in `src/data/pages.ts`, rendered via `<RichText>` (scraper extended). `/contact` from `FOOTER_CONTACT` + form; `/faq` = 14 live items in a `<details>` accordion; `/blogs` + `/blog/details/[slug]` = 6 posts, full bodies; `/track/order` + `/wishlist` = static shells. Added `@tailwindcss/typography`. Build green.

- [Prototype the category listing page](tickets/06-prototype-category-listing-page.md): `/category/[slug]` server page → client `CategoryBrowser` island (`src/components/shop/`). Interactive client-side over the in-memory product array: sort (latest/oldest/price), per-page (16/20/24/36), numbered pagination, max-price cap, "Showing X-Y of N". Brand/flag filters dropped (not in data); subcategories render as nav links. Reuses `ProductCard`.
- [Prototype the product detail page](tickets/07-prototype-product-detail-page.md): `/product/[slug]` server page + `src/components/shop/` client islands — `product-gallery` (thumb switcher), `product-purchase` (qty stepper + add-to-cart + WhatsApp/call), `product-tabs` (Specification/Description/Reviews). Related rail via `getProductsByCategory`. Add-to-cart mutates redux-persist; delivery-date/gift options dropped (no model).
- [Download all live images into the repo](tickets/04-download-images-to-assets.md): images live in `public/images/**` referenced by root-relative `/images/...` strings (not `src/assets` + import). `scripts/localize-images.py` (`pnpm localize-images`, chained into `pnpm scrape`) downloads every manifest + `src/`-referenced CDN URL and rewrites all data files + component literals. Fixed a dead payment-strip URL. `next.config.mjs` `remotePatterns` emptied. Final: **647 files, 339 MB** (`public/images/products` = 333 MB). No `app-area.radianbd.com` image URL remains in `src/` except `_image-manifest.json` (the mapping record).
- [Define the test plan](tickets/10-define-test-plan.md): `.wayfinder/test-plan.md` — 3 axes. Axis 1 (data/correctness) automated + blocking: `pnpm typecheck` / `lint` (6 pre-existing baseline errors) / `build` / new **`pnpm check:data`** (`scripts/check-data.ts` — slug uniqueness+resolution, `generateStaticParams` parity, no remote image URLs, `/images/*` files exist, per-category coverage). Axes 2 (visual parity vs live, `playwright-cli`, 375/768/1024/1440) + 3 (responsive) are manual with a 12-row page matrix/checklist. **First full pass run 2026-08-28** (`.wayfinder/test-plan.md` Run log): axis 1 green; axis 3 found + fixed 2 shared-chrome horizontal-overflow bugs (Header logo width, footer newsletter `min-w-0`) — re-run 0px overflow on all 44 cells; axis 2 spot-checked home/category/product — layout parity good, one data defect filed as ticket 12.

- Homepage visual-parity pass 2 (2026-08-28, from a second live-screenshot review):
  [13 — "Best Selling" rail](tickets/13-homepage-best-selling-rail-two-rows.md)
  `ProductSection` now renders `PRODUCT_RAILS[0]` (10 slugs / 2 rows), heading +
  "View All" → `/category/best-selling`, no longer dumps all `PRODUCTS`;
  [14 — "Shop By Category"](tickets/14-category-showcase-match-live-layout.md)
  `CategoryShowcase` rebuilt to the live layout (grey panel, edge-bleed image,
  row-alternating side, plain links); `BannerGrid` + `CategoryList` deleted;
  [15 — cart tab](tickets/15-sticky-floating-cart-tab.md) new right-edge pinned
  `CartTab` ("N Items") in `ShopShell`;
  [16 — "Gift For Everyone"](tickets/16-gift-for-everyone-arched-cards.md)
  bordered arched cards w/ enclosed label + solid-purple arrows (was bare circles);
  [17 — sticky navbar](tickets/17-sticky-condensed-navbar-on-scroll.md) `Header`
  collapses to a condensed single row past `scrollY > 100`, mega-menu preserved.
  All: typecheck / lint (baseline 6) / build / check:data green.
- [Auth pages visual parity](tickets/18-auth-pages-visual-parity.md): the
  `src/features/auth/**` SaaS starter scaffold (blue "Join the Elite 1%" split,
  `LOGO` text, generic copy) is replaced with radianbd.com's centered-card
  look — `AuthWrapper` = centered white card on `--radian-bg` + "Back to
  homepage"; `Logo` renders `logo.webp`; `SignInForm` ("Welcome Back!" +
  phone/Send-OTP + OR + email/password + Remember me + Forgotten password +
  purple Login + Google + "Register account"); `SignUpForm` ("Create New
  Account" + confirm-password); schemas gained `phone?`/`rememberMe?`/
  `confirmPassword`. New helpers `auth-divider`, `google-button`,
  helpers. "Send OTP" + Google are **presentational only** — no OTP/OAuth
  backend in this clone. Routes stay `/auth/*`. **Rev 1**: first pass was a
  narrow shadcn card ("AI slop"); redone from the live screenshot as a wide
  two-panel layout (mobile-OTP panel | credentials panel + circular OR divider)
  inside a `max-w-5xl` card, and `/auth/*` now renders inside `ShopShell`
  (new `src/app/auth/layout.tsx`) so the storefront chrome shows. Shared
  `auth-shell.tsx` holds `AuthHeader` / `AuthPanel` / `OrDivider` / `IconInput` /
  `SocialFooter`.
- [Prototype the cart and checkout pages](tickets/08-prototype-cart-and-checkout.md): no standalone `/cart` (matches live). `CartSidebar` fleshed out — line items, qty steppers, remove, subtotal, "Proceed to Checkout" — reads/writes persisted `cart` slice. `/checkout` now a client page: delivery form + payment radios + live order summary (subtotal + flat ৳80 delivery); "Place Order" disabled on empty cart, submits to a static confirmation. New `src/components/shop/add-to-cart-button.tsx` shared. Build green.

- [Fix homepage occasion / recipient card wiring](tickets/12-fix-occasion-cards-data.md): `page.tsx` (ticket-05 refactor) passed `CATEGORIES` (167 nav entries) into "Shop by Occasion" and a stopgap `ROUND_CATEGORIES` into "Popular Categories". Rewired to `OCCASION_CARDS` (4 occasions) + `GIFT_FOR_CARDS` (11 recipient photos, = live "Gift For Everyone"); `CategoryStyle1`/`CategoryRound` retyped; deleted dead `ROUND_CATEGORIES` + `RoundCategory`. `home.ts` data was already correct. Found in the ticket-10 visual pass. Build/checks green.

## Not yet specified

- Image handling: resolved by ticket 04 — `next/image` with `/images/...` string
  paths from `public/`. Per-component `sizes` tuning still ad hoc.
- Interactivity depth: add-to-cart + cart drawer + checkout summary now mutate
  redux-persist state (tickets 06–08); wishlist is still a visual-only shell.
- Currency/number formatting (৳), any i18n.
- Carousel/animation fidelity vs the live site (hero slider, testimonials, product rails).
- SEO long-form content + FAQ accordion on the homepage — reproduce verbatim or summarise?
- Pagination behaviour with static data (client-side slice vs route param).
- Blog content volume — how many posts, full bodies or excerpts.
- Search modal behaviour with static data.
- Deployment / hosting of the static clone.

## Out of scope

- Real backend, API, or database; live product inventory sync.
- Checkout payment gateway integration; real order placement.
- Auth flows beyond the existing `src/features/auth` scaffold.
- Order-tracking backend, account dashboard data, admin panel.
