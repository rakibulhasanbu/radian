# Catalogue radianbd.com data shapes and scrape sources

Parent: map.md
Type: wayfinder:research
Status: closed
Assignee:
Blocked-by:

## Question

Enumerate every data entity the clone must store as arrays, its fields, and how
to extract it from the live site:

1. Entities: nav/mega-menu tree, categories (+ subcategories, images, slugs,
   result counts), banners/hero slides, homepage product rails (best selling,
   per-category), products (name, slug, price, original price, discount, rating,
   review count, images, "Dhaka City Only" flag, category, description),
   testimonials, blog posts, footer links, FAQ Q&A, "shop by occasion" cards,
   "gift for everyone" cards, payment-method icons.
2. For each: exact field list + types, and a sample record from the live site.
3. Extraction method: static HTML scrape vs any JSON/XHR endpoints on
   `app-area.radianbd.com` (check network calls, sitemap.xml, any `/api/*`).
   Note roughly how many records exist per entity and a sensible sample size to
   scrape for the data-driven templates.

Deliver as a markdown doc on a `research/catalogue-data-shapes` branch; leave a
context pointer here.

## Resolution

Findings documented in `.wayfinder/research/02-catalogue-data-shapes.md` on branch
`research/catalogue-data-shapes`.

Summary: radianbd.com is server-rendered "getCommerce 3.0.0" (Laravel). No JSON/XHR API;
`app-area.radianbd.com` is an image CDN only. Extraction = static HTML scrape, seeded from
`sitemap.xml` (393 URLs: 201 products, 167 category/filter URLs, 6 blog posts). Best structured
sources: per-product `ld+json` Product schema + inline GA4 `dataLayer items[]` (SKU, net price,
discount amount, full category path). 12 data entities + nav/mega-menu tree + product rails fully
specified with field types and live sample records in the doc. Recommend scraping the full catalogue
(small enough). Existing `src/data/home-data.ts` already models Banner/Category/Product/Testimonial/
BlogPost/SubCategory but needs extra product fields (sku, discount, images[], description,
specification[], categories[]) and new models for nav tree, FAQ, footer, occasion/gift-for cards.
