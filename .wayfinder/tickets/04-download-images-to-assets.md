# Download all live images into src/assets/images

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 11-build-scraper-and-populate-data.md

## Question

Manual work (AFK): using `src/data/_image-manifest.json` produced by ticket 11,
download every referenced image (banners, category/menu icons, product galleries,
blog thumbnails, testimonial avatars, payment strip, logo) from
`app-area.radianbd.com` into `src/assets/images` (subfoldered by kind, filename
from the manifest). Then rewrite every `src/data/*.ts` record and any component
literal from the remote CDN URL to the local asset path / import. Confirm no
`app-area.radianbd.com` or `radianbd.com` image URL remains in `src/`.

Record final image count and total size here. Resolved when `pnpm build` is
green with all images local.

## Resolution

Automated via `scripts/localize-images.py` (`pnpm localize-images`), driven by
`src/data/_image-manifest.json`.

- **Location decision**: images live in **`public/images/**`** and are referenced
  by **root-relative string paths** (`/images/...`) — not `src/assets` + static
  import. Rationale: the data layer is hundreds of plain typed records; string
  paths work directly with `next/image` and `generateStaticParams`, static
  imports would need generated `import` lines per product. Manifest values
  retargeted from `src/assets/images/` → `public/images/`.
- The script downloads every manifest URL + every `app-area.radianbd.com` URL
  found in `src/**`, then rewrites all data files and component literals
  (`Header`, `Footer`, `MobileMenu`, `CategoryStyle1`) to `/images/...`.
- Fixed a stale scraper literal: the payment strip was
  `company_logo/payment-methods.png` (404) → real file
  `company_logo/cRxqA1720483781.png`, patched in both `scripts/scrape.ts` and
  `src/data/home.ts`.
- `scripts/scrape.ts` header + `pnpm scrape` now chain the localizer so a
  re-scrape can't reintroduce CDN URLs. `next.config.mjs` `remotePatterns`
  emptied.

**Final count**: 647 image files, **339 MB** in `public/images/`
(products 333 MB, banners 2.6 MB, blog 1.7 MB, testimonials 1.6 MB,
categories 1.5 MB, gift-for/occasions/company < 1 MB).

Verification: `pnpm check:data` (616 referenced images all present, no remote
CDN URLs in `src/data`), `pnpm build` green, prod server smoke test — `/`,
`/category/*`, `/product/*`, `/blogs`, `/blog/details/*`, `/checkout`, CMS pages
all 200, `next/image` serves the local files (200). Only `_image-manifest.json`
still contains CDN URLs (by design — it is the remote→local record).
