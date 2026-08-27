# Inventory: radianbd.com pages, sections, and design tokens

Research for ticket `01-inventory-pages-and-design-tokens`.
Method: `curl -s -H "User-Agent: Mozilla/5.0"` + WebFetch against the live site
on 2026-08-27. The live site is a server-rendered PHP/"Getcommerce" storefront
(getcommerce.xyz SaaS). Bootstrap-ish grid + custom "home-page" component CSS,
Swiper sliders, Fancybox/Magnific popups, Font Awesome + custom icon fonts,
toastr notifications.

---

## 1. Page types and URL patterns

| Page | URL pattern | Notes |
|---|---|---|
| Home | `/` and `/home` | identical content |
| Category / listing | `/category/<Slug>` | slug casing varies on site (`/category/flowers`, `/category/All-Flowers`, `/category/chocolate`, `/category/balloons`, `/category/combos`). Case-insensitive in practice. |
| Category pagination | `/category/<slug>/?page=N` | query param `page` |
| Category sort | `?filter_sort_by=...` (form GET, field `filter_sort_by`) | + price range `min_price`/`max_price`, brand, product-flag filters |
| Product detail | `/product/<product-slug>` | **confirmed**. Slug is kebab-case product name, sometimes with trailing numeric id. e.g. `/product/pink-lily-roses-handy-bouquet` |
| Add to wishlist | `/add/to/wishlist/<product-slug>` | action endpoint |
| Cart | offcanvas drawer only — **no standalone `/cart` page** (`/cart` → 404). "Shopping Cart" slide-in panel in header. |
| Checkout | `/checkout` → 302 redirect to `/` when not authenticated (requires login) |
| Order tracking | `/track/order` | public, "Getcommerce" user body template |
| Login / register | `/login` | phone OTP ("Send OTP", placeholder `01*********`) OR email + password |
| My account dashboard | `/home` (same as home when logged in) |
| My orders | `/my/orders` | 302 to login when logged out |
| My wishlist | `/my/wishlists` |
| Payment history | `/my/payments` |
| Support tickets | `/support/tickets` |
| Blog list | `/blogs` | sidebar: "Blog Categories", "Random Posts" |
| Blog detail | `/blog/details/<slug><numeric-id>` | e.g. `/blog/details/how-to-surprise-your-partner-with-flowers-tips-for-a-memorable-gift1753260487` |
| About | `/page/about-us` | generic CMS `/page/<slug>` |
| Contact | `/contact` |
| FAQ | `/faq` (also linked as `/faqs`) |
| Privacy Policy | `/page/privacy-policy` |
| Terms & Conditions | `/page/terms-conditions` |
| Shipping Policy | `/page/shipping-policy` |
| Return & Refund Policy | `/page/return-refund-policy` |
| Price list (merchant) | `/pricelist` |

WhatsApp order: `//api.whatsapp.com/send/?phone=8801519779378&text=...`
Messenger: `https://m.me/341678165697164`

---

## 2. Homepage section order (top → bottom)

1. **Header top strip** – "Track Order", "Sign In", "Wishlist (0)", "Cart (0) / Shopping Cart" drawer trigger. No rotating promo/announcement bar text was present at fetch time (the strip only holds utility links). Search box placeholder: `Search in...`.
2. **Header main bar** (`header.style-6`) – logo, large search input, account, wishlist dropdown, cart offcanvas.
3. **Sticky nav bar** (`header-bottom sticky-content fix-top sticky-header`) – main menu + mega menu (section 3 below).
4. **Hero** (`section.hero.style-6.intro-section`) – Swiper image slider, `border-radius: 24px` slides.
5. **Featured Categories** (`section.category.style-1.top-category`, padding 40px 0) – `<h2>Featured Categories</h2>`, category tiles.
6. **Category round row** (`section.category.round`) – circular category thumbnails.
7. **Best Selling** product section (`section.product-section.style-3.section-padding`) – head style-3: "Best Selling Flowers & Gifts / Surprise Your Loved Ones", product-card grid/slider (`card-style-5`).
8. **Shop By Occasions & Relations** (`section.category.list`) – `<h3>Shop By Occasions & Relationss</h3>` (sic), link list layout.
9. **Banner grid** (`section.banner-grid.section-padding`) – promotional image grid.
10. **Gift For Everyone** (`section.category.round`) – `<h3>Gift For Everyone / Surprise You...</h3>`, round category tiles.
11. **Testimonials** (`section.testimonial.testimonial-style-1.section-padding`).
12. **Latest Blogs** (`section.blog.blog-style-1.section-padding`) – head style-4 "Latest Blogs" + "View all" link, blog cards.
13. **SEO content block** (`section#seo-content.toggle`, padding 40px 0) – long collapsible marketing copy with H2/H3s: "Why Choose Radian Flower & Gift Shop?", "Fresh & Artificial Bouquets…", "Chocolate & Balloon Bouquets", "Gift Hampers & Combos", "Personalized & Custom Gifts", "Same-Day Flower Delivery & Easy Ordering", "Event & Wedding Decoration Services", "Occasion-Based Quick Links", "Reliable Delivery Across Bangladesh", "Offers & Discounts", plus "FAQs for Radian Flower & Gift Shop" (5 Q&A).
14. **Footer** (`footer.style-3`) – see section 3.

### Category / listing page order
1. Breadcrumb: `Home / <Category>` (`breadcrumb-nav`).
2. Page heading (category name).
3. Two-column: left **filter sidebar**, right toolbar + product grid.
   - Sidebar filters: **Category** (subcategory link list — e.g. for Chocolate: Best Selling, All Chocolates, Chocolate Bouquets, Luxury Chocolates, Personalized Chocolates, Heart-shaped Chocolates, Chocolate Gift Boxes, Same Day Delivery, Flavor Styles, Signature Brands), **Price range** (min/max slider + "Go"), **Brands**, **Product Flag**.
4. Toolbar: showing-count text `&nbsp; Showing 1-16 of 259 results`; **Sort** `<select name="filter_sort_by" id="filter_sort_by">` options: `Default Sorting`, `Sort by Latest`, `Sort by Oldest`, `Price Low to High`, `Price High to Low`; **Show per page**: 16 / 20 / 24 / 36.
5. Product grid — **4 columns** desktop (`main-content shop__product--wrapper`).
6. Pagination (`pagination__area`) — numbered pages + prev/next arrows; URL `?page=N`.

### Product detail page order (`/product/<slug>`)
1. Breadcrumb: `Home / Products / <Name>`.
2. Two-column (`product.product-single.row`):
   - Left: image gallery — `swiper-container product-single-swiper` main slider + thumbnails (Fancybox zoom), ~5 images.
   - Right (`product-details`): title, price `৳3,500`, delivery badge `ϟ Dhaka City Only` (class `thirty-minute-show dhaka-city-only`), rating `0.0 (0 Reviews)`, quantity selector, action buttons **"Add to Cart"**, **"Buy Now"**, plus **"Order on WhatsApp"** / **"Call for order"**, wishlist button, social share (Facebook/Twitter/WhatsApp/LinkedIn).
3. **Product tabs** (`tab tab-nav-boxed tab-nav-outline tab-nav-center`): **Specification**, **Description**, **Customer Reviews (0)**.
4. **"Frequently bought together"** — 3 bundled items with combined price.
5. **Related products** (`section.related-product-section`) — grid of ~12 cards.

### Blog list (`/blogs`)
Heading "All Blogs", main column of post cards, sidebar "Blog Categories" + "Random Posts".

### CMS pages (`/page/*`, `/contact`, `/faq`)
Breadcrumb + title + body content; contact page also has "Company / Accounts / Showroom Location" info blocks and a newsletter ("Sign Up Newsletter") widget.

---

## 3. Header, mega-menu, footer, mobile nav

### Top-level menu
`Home`, `Flowers`, `Chocolates`, `Balloons`, `Combos`, `Moments & Memories`
(weddings/events), `Gifts`, `Occasions`. Each opens a `megamenu-item` panel.

### Flowers mega-menu (representative — grouped columns)
- **Featured Selections**: All Flowers, Best Selling, Bridal Bouquets, Premium Flower Bag, Flower Bouquets, Luxury Flowers, Basket Arrangements, Stand Bouquets, Hand Bouquets, Same Day Delivery, Corporate Bouquet, Luxury Flower Box
- **Bloom Varieties**: Roses, Lilies, Orchids, Carnations, Gerberas, Sunflowers, Mixed Flowers, Tulips (Seasonal), Dried & Preserved Flowers, Gypsy, Artificial Flowers
- **Bloom by Color**: Red / Pink / White / Yellow / Orange / Purple / Blue / Mixed Color Flowers
- **Special Moments**: Birthday, Anniversary, Love & Romance, … (occasion links)

Full category slug list captured (partial): all-balloon-bouquets, All-Chocolates,
All-Combos, All-Flowers, Anniversary, Artificial-Flower-Jewelry,
Artificial-Flowers, Baby-Shower-Welcome-Baby, Balloon-Decoration, balloons,
Balloons-Chocolates, Balloons-Flowers, Balloons-Teddy, Balloon-Surprise-Boxes,
Basket-Arrangements, Bedroom-Setup, Best-Friend, Best-Selling, Birthday,
Birthday-Item, Blue-Flowers, Boshonto-Utsab, Boss, boxed-flowers,
Bridal-Bouquets, Bride-Groom-Garland, Brother, Cadbury-Dairy-Milk,
Car-Floral-Decoration, Carnations, chocolate, Chocolate-Bouquets,
Chocolate-Gift-Boxes, Chocolate-Hampers, Chocolates-Teddy, Christmas, colleagues,
combos, Congratulations, Corporate-Bouquet, Corporate-Gifting,
Custom-Message-Balloons, Dark-Chocolates, Dried-Preserved-Flowers, Eid-ul-Adha,
Eid-ul-Fitr, Event-Flowers, Farewell, Father, Father's-Day, Ferrero-Rocher,
flower-bag, Flower-Bouquets, Flower-Chocolate-Balloon, flowers-best-selling,
Flowers-Chocolates, Flowers-Gift-Box, Flowers-Teddy, Flower-Vase, For-Her,
For-Him, Friendship-Day, Gerberas, Get-Well-Soon, Gift-Diaries, Gift-Hampers,
Greeting-cards, Gypsy, Hand-Bouquets, Heart-Shaped-Balloons,
Heart-shaped-Chocolates, Husband, I'm-Sorry, Independence-Day, jewelry-box, kids,
Kinder-Joy, KitKat, … (site has 100+ category slugs).

### Footer (`footer.style-3`, bg `#f5f5f5`)
- **Company block**: address (Gulshan-1, Dhaka), phone `01519779378` (`tel:`), email `radianbd360@gmail.com`, social (Facebook, Instagram, Twitter).
- **Column – content**: The blog, Terms and Conditions, Privacy Policy, Shipping Policy, Return & Refund Policy, About Us, Contact Us.
- **Column – account**: My account, My orders, My wishlist, Payment history, Support ticket, Order Tracking, Update Pricelist.
- **Column – customer care**: Customer Care, Track my order, Return & Refund, Shipping & Delivery (placeholder `#`/`/` links).
- **Newsletter**: "Sign Up Newsletter" / "Type Your E-mail" / "Don't worry, we won't spam you!".
- **Footer bottom**: payment method icons, "Powered by Getcommerce".

### Mobile
- **Drawer** (`mobile-menu-wrapper` / `mobile-menu-container scrollable` + `mobile-menu-overlay`): "Main Menu" / "Categories" tabs, full category tree, About Us, Wishlists, Faqs.
- **Sticky bottom bar** (`sticky-footer`, mobile only): **Home**, **Menu**, **Cart (count)**, **Search**, **Account** (Login/Register).
- Sticky top header on scroll (`fix-top sticky-header`).

---

## 4. Design tokens

### Colours (`/assets/css/variable-colors.css` `:root`)
| Token | Hex |
|---|---|
| `--primary-color` | `#000` (black — used for text/buttons) |
| `--secondary-color` | `#d4145a` (magenta/rose — brand accent) |
| `--white-color` | `#fff` |
| `--off-white-color` | `#f5f5f5` |
| `--title-color` | `#222831` |
| `--paragraph-color` | `#252a34` |
| `--body-color` | `#666` |
| `--border-color` / `--border-color-light` | `#ccc` |
| `--alert-color` | `#ff1818` |
| `--success-color` | `#34be82` |
| `--warning-color` | `#f8b400` |
| `--hints-color` | `#767a7a` |
| `--grey-color` | `#00baa3` (teal) |
| `--grey-color-light` | `#f5f5f5` |
| `--light-color` | `#999` |

Other colours seen in component CSS: greens `#4caf50`, `#799b5a`, `#3c8a38`
(sale/eco badges), teal family `#00baa3 / #00dec2 / #00adef / #0073b2`, footer
text `#626571`, card text `#666` / `#999`, translucent overlays
`rgba(255,255,255,0.2)`, `#34be8233`, `#ffffffcf`. Header accent text `#e7f6f1`.

### Typography
- Primary font: **Poppins** (Google Fonts, loaded `wght 100–900` + italics),
  applied as `font-family: Poppins, sans-serif !important`.
- Secondary/fallback in base `style.css`: `"Open Sans", sans-serif`.
- Icon fonts: Font Awesome 5/6 Free, `uicons-bold-rounded`, `Getcommerce`.
- Font sizes in components range `10, 12, 13, 14, 15, 16, 20, 22, 24, 28, 36, 42 px`
  and rem values `0.8rem, 1.2em, 1.3rem, 1.4em`. Section headings ~`28–42px`
  desktop, product name ~`13–16px`, price ~`1.3rem`, meta ~`12px`.

### Spacing
- Section vertical rhythm: inline `padding: 40px 0` on most home sections; utility
  class `section-padding`.
- Common gap scale: `4, 8, 12, 16, 18, 24, 28, 48 px`.
- Margin-bottom scale: `4, 6, 8, 12, 16, 20, 24, 26 px`; margin-top `2, 8, 16,
  20, 28, 32, 40 px`.
- Hero padding-top `24px`, padding-bottom `20–40px`.
- Section-head chip padding `8px 10px` / `12px 24px`.

### Border radius
`4px` (buttons/inputs/badges), `6px`, `8px` (cards, footer widgets),
`0.3rem`, `16px` (product-card media — split `16px 16px 0 0` top /
`0 0 16px 16px` bottom), `24px` (hero slides, large cards),
`30px` (pill buttons / section-head chips / search).

### Shadows / motion
- Cards use subtle `box-shadow` transitions rather than heavy static shadows;
  `transition: box-shadow 0.3s`, `transition: all 0.3s ease`, hover-reveal of
  action buttons via `opacity/visibility 0.3s` and `bottom 0.3s`.
- `animate.min.css` (Animate.css) used for on-scroll reveals.

### Layout container & breakpoints
- Container `max-width: 1320px` (wide variant `1820px`).
- Breakpoints observed in `style.css` media queries:
  `375, 479, 575, 767/768, 900, 991, 1036, 1199, 1200, 1300, 1320, 1600, 1921 px`.
  Practical set: **mobile <576**, **576–767**, **768–991** (tablet),
  **992–1199**, **1200–1320**, **>1320** desktop. Component CSS mostly keys on
  `max-width: 767px` (mobile) and `768–1199.99px` (tablet).
- Product grid: 4-col desktop → 3 → 2 (tablet) → 2/1 (mobile).

---

## 5. Product-card anatomy (`card-style-5`)

- Media block: `product-media` with rounded top corners (`16px 16px 0 0`),
  primary + secondary (hover-swap) image, `border-radius: 24px` on some variants.
- Badge(s): top-left flag e.g. `ϟ Dhaka City Only`, sale/discount flag
  (green `#4caf50` / `#799b5a`), "Best Selling".
- Hover action column (`product-action-vertical`): wishlist
  (`wishlist__btn w-icon-heart`), quick add to cart
  (`btn-product-icon btn-cart w-icon-cart addToCart`); some show quick-view.
- Body (`product-details`): `product-name` (link to `/product/<slug>`),
  `product-price` in Taka `৳`, star rating + `(0 Reviews)`.
- Bottom "Add to Cart" button revealed on hover on desktop, always visible on
  mobile.

### Category-page controls recap
- Sort select `filter_sort_by`: Default Sorting, Sort by Latest, Sort by Oldest,
  Price Low to High, Price High to Low.
- Per-page: 16 (default), 20, 24, 36.
- Showing text: `Showing 1-16 of 259 results`.
- Pagination: numbered + prev/next arrows, `?page=N`.
- Filters: subcategory list, price range (min/max + Go), brands, product flag.

---

## Key CSS/asset references
- `/assets/css/variable-colors.css` — colour tokens
- `/assets/css/style.css` — base/grid/container/breakpoints
- `/assets/css/home-page.css` — component import manifest
- `/assets/css/home-page/header/header-style-6.css`
- `/assets/css/home-page/hero/hero-style-6.css`
- `/assets/css/home-page/product-card/card-style-5.css`
- `/assets/css/home-page/product-section/product-section-style-3.css`
- `/assets/css/home-page/category/category-style-1.css`, `category-style-6.css`,
  `category-style-round.css`, `category_sub_list.css`
- `/assets/css/home-page/section-head/section-head.css`
- `/assets/css/home-page/footer/footer-style-3.css`
- `/assets/css/home-page/testimonial/testimonial-style-1.css`
- `/assets/css/home-page/blog/blog-style-1.css`
- Google Fonts: `Poppins` ital,wght 100–900
- Vendors: swiper, fancybox, magnific-popup, animate.css, fontawesome-free,
  uicons, toastr
