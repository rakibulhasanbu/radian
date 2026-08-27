# Download all live images into src/assets/images

Parent: map.md
Type: wayfinder:task
Status: open
Assignee:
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
