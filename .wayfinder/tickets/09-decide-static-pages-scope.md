# Decide static pages scope and content source

Parent: map.md
Type: wayfinder:grilling
Status: closed
Assignee: rakibulhasanbu@gmail.com
Blocked-by: 01-inventory-pages-and-design-tokens.md

## Question

For about, contact, blog list, blog detail, track-order, wishlist, and the
policy pages (terms, privacy, shipping, return & refund): decide which to build,
whether their body copy is scraped verbatim into data or paraphrased, how blog
posts are modelled (count, full body vs excerpt), and how much of track-order /
wishlist is a real feature vs a static shell.

## Resolution

Decided and implemented. `pnpm build` green.

- **CMS pages** (`/page/about-us`, `/page/privacy-policy`, `/page/terms-conditions`,
  `/page/shipping-policy`, `/page/return-refund-policy`): body copy scraped
  **verbatim** from the live site and converted to TipTap JSON in
  `src/data/pages.ts` (`SITE_PAGES`, `getSitePageBySlug`), rendered via the
  shared `<RichText>`. `scripts/scrape.ts` extended with `scrapeCmsPages()`.
- **`/contact`**: built from `FOOTER_CONTACT` (address/phone/email) + a static
  message form.
- **`/faq`**: all 14 live FAQ items (`FAQS`), native `<details>` accordion.
- **Blog**: `/blogs` lists all 6 posts; `/blog/details/[slug]` renders the full
  body (TipTap, already scraped in ticket 11). Full bodies, not excerpts.
- **`/track/order`, `/wishlist`**: functional-looking static shells, no backend
  (empty states + forms) — consistent with the ticket-05 decision.
- Added `@tailwindcss/typography` (`@plugin` in globals.css) so `<RichText>`
  prose renders styled.
