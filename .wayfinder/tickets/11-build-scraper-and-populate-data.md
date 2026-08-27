# Build the scraper and populate the data layer

Parent: map.md
Type: wayfinder:task
Status: open
Assignee: rakibulhasanbu@gmail.com
Blocked-by: 03-decide-data-module-structure.md

## Question

Manual work (AFK): build `scripts/scrape.ts` (run with `pnpm tsx`, cheerio +
jsdom, no headless browser) that crawls radianbd.com per the pipeline in
`.wayfinder/research/02-catalogue-data-shapes.md` and regenerates the
`src/data/*` files with the **full live catalogue** in the shapes fixed by
ticket 03:

- All ~201 products (JSON-LD + inline GA4 `dataLayer items[]` + gallery +
  Specification table + "Product Details" HTML → TipTap JSON via
  `generateJSON(html, richTextExtensions)`).
- ~25 real categories + `type:"filter"` aliases + full nav/mega-menu tree.
- All 6 blog posts (body HTML → TipTap JSON), 11 testimonials, ~24 FAQs,
  footer groups, occasion/gift-for cards, hero + grid banners, product rails.

Output: updated `src/data/*.ts` + `src/data/_image-manifest.json`
(`{ remoteUrl: localPath }` for every image, feeding ticket 04). Keep remote
CDN URLs in the data for now; ticket 04 rewrites them to local imports.

Resolved when `pnpm build` is green with the real catalogue and every
`/category/<slug>` + `/product/<slug>` slug in the data resolves.
