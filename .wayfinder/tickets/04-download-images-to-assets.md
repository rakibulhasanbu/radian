# Download all live images into src/assets/images

Parent: map.md
Type: wayfinder:task
Status: open
Assignee:
Blocked-by: 02-catalogue-data-shapes-and-scrape-sources.md

## Question

Manual work (AFK): download every image the clone references — banners, category
images, product images, blog thumbnails, testimonial avatars, payment icons,
logo — from `app-area.radianbd.com` / `radianbd.com` into `src/assets/images`
(subfoldered by kind). Produce a `url -> local path` map so ticket 03's data
records and the components can be rewritten to local imports. Record final image
count and total size here.

Depends on ticket 02 for the full URL list; can begin early from the URLs
already in `src/data/home-data.ts`.
