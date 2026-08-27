# Catalogue radianbd.com — data shapes & scrape sources

Branch: `research/catalogue-data-shapes`
Ticket: `.wayfinder/tickets/02-catalogue-data-shapes-and-scrape-sources.md`
Date: 2026-08-27

## 1. Platform & extraction method

- radianbd.com runs **"getCommerce 3.0.0"** (`<meta name="generator" content="getCommerce 3.0.0">`,
  `window.getCommerce = { version: '3.0.0' }`). Laravel-style stack (has `csrf-token` meta, Blade-rendered HTML).
- **Fully server-side rendered HTML.** No `__NEXT_DATA__`, no Nuxt, no `<script type="application/json">`
  data island. No `/api/*`, no XHR/fetch/axios calls in page source. `app-area.radianbd.com` is **only a
  static asset/image CDN** (`/productImages/`, `/banner/`, `/menu_images/`, `/company_logo/`, `/blogImage/`,
  `/Menu_images/*.svg`). It exposes **no JSON API**.
- Structured data available for scraping:
  - `sitemap.xml` at `https://radianbd.com/sitemap.xml` — 393 URLs total, enumerates every product,
    category and blog URL (see counts below). This is the crawl seed.
  - `<script type="application/ld+json">` — `Organization` on home; **`Product` schema on every product page**
    (`name`, `image`, `description`, `sku`, `brand.name`, `offers.price`, `offers.priceCurrency` = BDT,
    `offers.availability`).
  - **GA4 dataLayer `items[]` array embedded inline in the HTML** of category pages (16 items/page) and
    product pages. Rich per-product record:
    `item_id` (= SKU, e.g. `"Rose 4"`), `item_name`, `price` (net, integer BDT), `discount` (amount off,
    integer; 0 if none), `item_brand`, `item_variant`, plus `item_category`, `item_category2` …
    `item_categoryN` (the full ancestor/tag path, up to ~56 entries per product).
  - Product card HTML on category/rail pages carries hidden inputs `#product_price` and
    `#product_discount_price`.

**Recommended extraction pipeline:** crawl `sitemap.xml` → for each `/category/*` page paginate
`?page=N` and scrape product cards + inline GA4 `items[]` → for each `/product/*` page scrape ld+json +
GA4 item + gallery `<img data-src>` + Specification table + description HTML → scrape `/blogs`, `/faq`,
`/about`, `/contact`, footer, and homepage sections once. Pure HTML scraping (cheerio/BeautifulSoup);
no headless browser needed. Images: rewrite `https://app-area.radianbd.com/...` → local `/public` or keep
hot-linked during dev.

## 2. Volumes (from sitemap.xml)

| Entity | Count | Notes |
|---|---|---|
| Product URLs (`/product/*`) | **201** | canonical product pages |
| Category URLs (`/category/*`) | **167** | includes real categories + filter aliases (colors, brands, `best-selling`, `same-day-delivery-2/3/4`, `Tranding`, `Recommended`, `Latest`) |
| Blog detail URLs (`/blog/details/*`) | **6** | plus 3 stale `/blog/<tag><ts>` stubs |
| Static pages | ~12 | shop, about, faq, contact, blogs, policy pages, track/order |
| Category listing "All Flowers" | 248 results | but only 201 unique products across whole site (products live in many categories) |
| Top-level nav sections | 7 | Home, Flowers, Chocolates, Balloons, Combos, Gift For, Moments & Memories (+ seasonal: Mother's Day, Valentine's Day) |
| Mega-menu groups per section | 3–4 | e.g. Flowers = Featured Selections / Bloom Varieties / Bloom by Color / Special Moments (~40 links) |
| Homepage best-selling rail | ~10 products | |
| Testimonials | 11 | |
| FAQ Q&A | ~24 | `#collapse1`…`#collapse24` |
| Footer link groups | 4 | Company, Accounts, Showroom Location, Contact Information |
| "Shop by occasion" cards | 4 | Birthday / Anniversary / Gifts for Him / Gifts for Her |
| "Gift for everyone" cards | 11 | Women, Men, Sister, Husband, Wife, Father, Teacher, Mother, Boss, Best Friend, Brother |
| Hero slides | 3 | |
| Banner grid | 2 (Birthday, Anniversary) | |

**Recommended scrape sample for data-driven templates:** scrape **all 201 products** (small enough,
full catalogue) and **all 6 blog posts**. For categories, model the ~25 *real* categories +
subcategory tree from the mega-menu, ignore the pure filter aliases (or keep them as `type: 'filter'`).
If a smaller seed is wanted for the first template pass: 40 products spanning Flowers / Chocolate /
Balloons / Combos / Gifts + all 6 blogs + full nav tree + 11 testimonials + 24 FAQs.

## 3. Entities — fields, types, sample records

### 3.1 Nav / mega-menu tree
```
NavSection { title: string; slug?: string; groups: NavGroup[] }
NavGroup   { title: string; items: NavLink[] }
NavLink    { label: string; slug: string }        // slug -> /category/<slug>
```
Sample:
```
{ title: "Flowers", slug: "flowers", groups: [
  { title: "Featured Selections", items: [
    { label: "All Flowers", slug: "all-flowers" },
    { label: "Best Selling", slug: "flowers-best-selling" },
    { label: "Bridal Bouquets", slug: "Bridal-Bouquets" }, ... ] },
  { title: "Bloom Varieties", items: [ { label: "Roses", slug: "Roses" }, { label: "Lilies", slug: "Lilies" }, ... ] },
  { title: "Bloom by Color", items: [ { label: "Red Flowers", slug: "Red-Flowers" }, ... ] },
  { title: "Special Moments", items: [ { label: "Birthday", slug: "birthday" }, ... ] } ] }
```

### 3.2 Category
```
Category {
  id: number
  name: string            // "All Flowers"
  slug: string            // "all-flowers"  -> /category/<slug>
  image: string | null    // app-area.radianbd.com/Menu_images/*.svg or menu image (only top-level have icons)
  parentSlug: string | null
  resultCount: number      // shown as "1-16 of 248"
  type: "category" | "filter"   // filter = color/brand/best-selling/same-day aliases
}
```
Sample: `{ name: "All Flowers", slug: "all-flowers", image: null, parentSlug: "flowers", resultCount: 248, type: "category" }`
Top-level icon sample: `{ name: "Flowers", slug: "flowers", image: "https://app-area.radianbd.com/menu_images/6sAs61753270323.svg", parentSlug: null }`

### 3.3 Banner / hero slide
```
Banner { id: number; src: string; alt: string; href: string }
```
Sample: `{ src: "https://app-area.radianbd.com/banner/GtB6N1780483078.png", alt: "", href: "/product/luxury-100-red-roses-bouquet-wrapped-in-premium-black-paper..." }`
Secondary banner-grid item: `{ src: "https://app-area.radianbd.com/banner/77TfN1779704840.png", alt: "Birthday", href: "/category/birthday" }`

### 3.4 Homepage product rail
```
ProductRail { id: number; title: string; viewAllSlug?: string; products: Product[] }
```
Sample: `{ title: "Best Selling Flowers & Gifts", viewAllSlug: "best-selling", products: [ <Product>, ... ] }`
Other rails on home: per-category link groups ("Flower", "Chocolate", "Combos", "Moments & Memories")
each = `{ title, links: NavLink[] }`.

### 3.5 Product
```
Product {
  id: number
  sku: string              // "Rose 4"  (= GA4 item_id)
  name: string             // "Red Rose Box Arrangement"
  slug: string             // "red-rose-box-arrangement" -> /product/<slug>
  price: number            // 2999  (net price paid, integer BDT)
  discount: number         // 0  (amount off in BDT; from GA4 item.discount / #product_discount_price)
  originalPrice: number | null   // price + discount when discount>0, else null
  currency: "BDT"
  rating: number           // 0.0
  reviewCount: number      // 0
  dhakaCityOnly: boolean    // card badge "ϟ Dhaka City Only"
  images: string[]         // gallery, app-area.radianbd.com/productImages/*.png|jpg|jpeg|webp
  image: string            // primary (ld+json image / og:image)
  description: string      // marketing paragraph (ld+json description / meta description)
  descriptionHtml: string  // "Product Details" rich HTML from the product tab
  specification: { item: string; quantity: string }[]  // from Specification table
  keywords: string[]       // meta keywords, comma-split
  categories: string[]     // full ancestor+tag path from GA4 item_category*  (e.g. ["Home","Flowers","All Flowers","Boxed Flowers","Roses","Red Flowers","Occasions",...])
  brand: string | null     // usually "" ; og product:brand sometimes "Fejmo"/"Fejmo" placeholder
}
```
Sample (from `/product/red-rose-box-arrangement`, ld+json + inline GA4):
```json
{
  "sku": "Rose 4",
  "name": "Red Rose Box Arrangement",
  "slug": "red-rose-box-arrangement",
  "price": 2999,
  "discount": 0,
  "originalPrice": null,
  "currency": "BDT",
  "rating": 0.0,
  "reviewCount": 0,
  "dhakaCityOnly": true,
  "image": "https://app-area.radianbd.com/productImages/8wSNx1753716342.png",
  "images": ["https://app-area.radianbd.com/productImages/8wSNx1753716342.png",
             "https://app-area.radianbd.com/productImages/1753716342q8pJn.png",
             "https://app-area.radianbd.com/productImages/1753716343ww7kv.png"],
  "description": "Shop “Scarlet Garden” – a red rose box with chamomile and gypsy flowers. Elegant floral gift for love, birthday, or congratulations. Available for same-day delivery in Dhaka.",
  "specification": [
    { "item": "Local Red Rose", "quantity": "18 pieces" },
    { "item": "White Gypsy Flower", "quantity": "2 sticks" },
    { "item": "Box", "quantity": "1 piece" }
  ],
  "categories": ["Home","Tranding","Recommended","Latest","Flowers","All Flowers","Boxed Flowers",
                 "Bloom Varieties","Roses","Bloom by Color","Red Flowers","Occasions","Pohela Boishakh"]
}
```
Discounted sample (GA4 item on `/category/all-flowers`):
`{ "item_id":"Sun flower 11", "item_name":"15-Pieces Fresh Sunflower Hand Bouquet in Golden Wrap", "price":4050, "discount":449 }` → originalPrice 4499, price 4050.
Card markup fields: `<ins class="new-price">৳999</ins>`, hidden `#product_price=999`,
`#product_discount_price=0`, `.ratings-container .star-num` = "0.0", `.sold-item` = "(0 Reviews)",
`.dhaka-city-only` div = badge, `<img class="lazy" data-src=...>`.

### 3.6 Testimonial
```
Testimonial { id: number; author: string; text: string; rating: number; image?: string }
```
Sample: `{ author: "Md Mazharul Islam", text: "Thank You Radian BD, I can't explain how happy she was!...", rating: 0.0 }`
(11 total; several are Bangla, e.g. `{ author: "Sabbir", text: "ওকে, থ্যাংক ইউ ভাইয়া ❤️ ঠিক টাইমে পৌঁছেছে দেওয়ার জন্য" }`)

### 3.7 Blog post
```
BlogPost {
  id: number
  title: string
  slug: string             // -> /blog/details/<slug>
  excerpt: string
  image: string            // app-area.radianbd.com/blogImage/*
  date: string             // "23 Jul, 2025"
  bodyHtml: string
  keywords: string[]
}
```
Sample: `{ title: "Top 7 Tips to Keep Your Fresh Flowers Last Longer at Home",
  slug: "top-7-tips-to-keep-your-fresh-flowers-last-longer-at-home",
  excerpt: "Always use clean water in your vase...", date: "23 Jul, 2025",
  image: "https://app-area.radianbd.com/blogImage/..." }`
All 6 slugs:
- top-7-tips-to-keep-your-fresh-flowers-last-longer-at-home
- why-sameday-flower-delivery-makes-your-gifts-extra-special
- 5-unique-gift-combo-ideas-for-every-occasion-flowers-chocolates-and-more
- top-10-popular-flowers-and-their-meanings-choose-the-perfect-bouquet-for-every-occasion
- how-to-choose-the-right-gift-for-your-loved-ones
- how-to-surprise-your-partner-with-flowers-tips-for-a-memorable-gift1753260487

### 3.8 Footer links
```
FooterGroup { title: string; links: { label: string; href: string }[] }
FooterContact { address: string; phone: string; email: string; socials: {facebook,instagram} }
```
Groups: **Company** (The blog, Terms and Conditions, Privacy Policy, Shipping Policy, Return & Refund Policy, About Us, Contact Us),
**Accounts** (My account, My orders, My wishlist, Payment history, Support ticket, Order Tracking, Update Pricelist),
**Showroom Location** (Customer Care, Track my order, Return & Refund, Shipping & Delivery),
**Contact Information** — address "House -1, Road-2, Lake pare, Gudaraghat, Gulshan -1, Dhaka, Bangladesh",
phone `01519779378`, email `radianbd360@gmail.com`, socials facebook.com/radiangiftshop, instagram.com/radiangiftshop.
Copyright: "Copyright © 2026 Radian Powered by Getcommerce".

### 3.9 FAQ
```
Faq { id: number; question: string; answer: string }  // answer may be plain text w/ emoji
```
Sample: `{ question: "How can I contact your support team?", answer: "📞 Phone: 01519779378\n💬 WhatsApp: 01519779378\n📧 Email: support@radianbd.com" }`
Others seen: "What makes Radian different?", "What if my item is damaged or incorrect?",
"What payment methods are available?", "How long does delivery take?", "How can I place an order on Radian?"
(~24 items, `#collapse1`…`#collapse24`).

### 3.10 "Shop by occasion" card
```
OccasionCard { id: number; label: string; slug: string; image: string }
```
Sample: `{ label: "Birthday Gifts", slug: "birthday", image: "https://app-area.radianbd.com/banner/..." }`
(4 cards: Birthday, Anniversary, Gifts for Him, Gifts for Her)

### 3.11 "Gift for everyone" card
```
GiftForCard { id: number; label: string; slug: string; image: string }
```
Sample: `{ label: "Mother", slug: "mother", image: "https://app-area.radianbd.com/menu_images/..." }`
(11: Women, Men, Sister, Husband, Wife, Father, Teacher, Mother, Boss, Best Friend, Brother)

### 3.12 Payment-method icons
Single strip `<div class="payment-gateway">` + `<div class="secure-payment">` with 1–2 combined
sprite images from the CDN (SSLCommerz-style aggregate image, not individual brand icons).
```
PaymentIcon { id: number; src: string; alt: string }
```

## 4. Existing model in repo — `src/data/home-data.ts` (354 lines)

Already defines types + hardcoded arrays: `Banner`, `Category {id,name,image,slug}`,
`RoundCategory`, `Product {id,name,image,price,originalPrice?,rating,reviewCount,slug}`,
`Testimonial {id,text,author,role,rating}`, `BlogPost {id,title,excerpt,image,date,slug}`,
`BannerGridItem`, `SubCategory {id,name,slug}`. Arrays: `BANNERS`, `CATEGORIES`, `ROUND_CATEGORIES`,
`PRODUCTS` (~15 placeholder), `TESTIMONIALS`, `BLOG_POSTS`, `BANNER_GRID_ITEMS`, `SUB_CATEGORIES`.

Gaps vs. live site to close when scraping:
- `Product` missing: `sku`, `discount`, `currency`, `dhakaCityOnly`, `images[]`, `description`,
  `descriptionHtml`, `specification[]`, `categories[]`, `keywords[]`. `originalPrice` should be derived
  from `price + discount`.
- `Category` missing: `parentSlug`, `resultCount`, `type` (category vs filter), and nav grouping.
- No model yet for: nav/mega-menu tree, product rails, FAQ, footer link groups, occasion cards,
  gift-for cards, payment icons. `Testimonial.role` does not exist on the source (drop or leave blank).
- `BlogPost` needs `bodyHtml`, `keywords`.

## 5. Answers to ticket sub-questions

1. Entities enumerated in §3 (12 entities + nav tree + rails).
2. Field lists + types + live sample records in §3.
3. **Extraction = static HTML scrape.** No JSON/XHR API; `app-area.radianbd.com` is image CDN only.
   Best structured sources: `sitemap.xml` (seed), per-product `ld+json`, and the inline GA4 `dataLayer`
   `items[]` arrays (give SKU, net price, discount amount, full category path). Volumes in §2.
   Sample size: scrape the **entire catalogue (201 products, 6 blogs, ~25 real categories + full nav
   tree, 11 testimonials, ~24 FAQs)** — it is small enough that full scrape beats sampling.
