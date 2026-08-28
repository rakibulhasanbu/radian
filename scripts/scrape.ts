/**
 * radianbd.com catalogue scraper — wayfinder ticket 11.
 *
 * Crawls the live site (sitemap + product / category / blog / home / faq pages)
 * with plain HTML scraping (cheerio + jsdom, no headless browser) and
 * regenerates every `src/data/*.ts` data file plus `src/data/_image-manifest.json`.
 *
 * Run:  pnpm scrape
 *       (= `tsx scripts/scrape.ts && python3 scripts/localize-images.py`)
 *
 * This script emits data with the live `app-area.radianbd.com` image URLs plus
 * `_image-manifest.json` mapping each to a local path. `scripts/localize-images.py`
 * (wayfinder ticket 04) then downloads every image into `public/images/**` and
 * rewrites the data files + component literals to `/images/**`. Run it after any
 * re-scrape or the data layer will point back at the CDN.
 *
 * Politeness: sequential requests, ~300ms delay, UA "Mozilla/5.0", retry x3.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { createHash } from "node:crypto"

import * as cheerio from "cheerio"
import { JSDOM } from "jsdom"

// --- jsdom globals so @tiptap/html generateJSON works in Node --------------
const dom = new JSDOM("<!doctype html><html><body></body></html>")
;(globalThis as unknown as Record<string, unknown>).window = dom.window
;(globalThis as unknown as Record<string, unknown>).document = dom.window.document
;(globalThis as unknown as Record<string, unknown>).DOMParser = dom.window.DOMParser
;(globalThis as unknown as Record<string, unknown>).Node = dom.window.Node

const { generateJSON } = await import("@tiptap/html")
const { default: StarterKit } = await import("@tiptap/starter-kit")
const richTextExtensions = [StarterKit]

// --- config --------------------------------------------------------------
const ORIGIN = "https://radianbd.com"
const DATA_DIR = join(process.cwd(), "src/data")
const DELAY_MS = 300
const UA = "Mozilla/5.0"

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

const CACHE_DIR = join(process.cwd(), ".scrape-cache")
const USE_CACHE = process.env.SCRAPE_NO_CACHE !== "1"
if (USE_CACHE && !existsSync(CACHE_DIR)) mkdirSync(CACHE_DIR, { recursive: true })

let requestCount = 0
async function fetchText(url: string, attempt = 1): Promise<string> {
  const cacheFile = join(CACHE_DIR, createHash("md5").update(url).digest("hex") + ".html")
  if (USE_CACHE && existsSync(cacheFile)) return readFileSync(cacheFile, "utf8")
  try {
    await sleep(DELAY_MS)
    requestCount++
    const res = await fetch(url, { headers: { "User-Agent": UA } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    if (USE_CACHE) writeFileSync(cacheFile, text)
    return text
  } catch (err) {
    if (attempt >= 3) {
      console.warn(`  ! giving up on ${url}: ${(err as Error).message}`)
      if (USE_CACHE) writeFileSync(cacheFile, "")
      return ""
    }
    console.warn(`  retry ${attempt} ${url} (${(err as Error).message})`)
    await sleep(DELAY_MS * attempt * 4)
    return fetchText(url, attempt + 1)
  }
}

// --- helpers ------------------------------------------------------------
const clean = (s: string | undefined | null) =>
  (s ?? "").replace(/\s+/g, " ").trim()

const decodeEntities = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

/** Convert a chunk of HTML into TipTap/ProseMirror JSON (StarterKit schema). */
function htmlToTipTap(html: string): unknown | null {
  const trimmed = (html ?? "").trim()
  if (!trimmed) return null
  try {
    const json = generateJSON(trimmed, richTextExtensions)
    if (!json || !Array.isArray((json as { content?: unknown[] }).content)) return null
    if ((json as { content: unknown[] }).content.length === 0) return null
    return json
  } catch (err) {
    console.warn(`  ! tiptap parse failed: ${(err as Error).message}`)
    return null
  }
}

// --- image manifest ---------------------------------------------------
const imageManifest: Record<string, string> = {}
function registerImage(remote: string, localPath: string) {
  if (!remote || !remote.startsWith("http")) return
  if (!imageManifest[remote]) imageManifest[remote] = localPath
}
const extOf = (url: string) => {
  const m = url.split("?")[0].match(/\.([a-z0-9]+)$/i)
  return m ? m[1].toLowerCase() : "png"
}

// --- types (loose, serialised to the fixed src/data/types.ts shapes) --
type NavLink = { label: string; slug: string }
type NavGroup = { title: string; items: NavLink[] }
type NavSection = { title: string; slug?: string; groups: NavGroup[] }

type ProductRecord = {
  id: number
  sku: string
  name: string
  slug: string
  price: number
  originalPrice: number | null
  discount: number
  currency: "BDT"
  rating: number
  reviewCount: number
  dhakaCityOnly: boolean
  image: string
  images: string[]
  description: string
  content: unknown | null
  specification: { item: string; quantity: string }[]
  keywords: string[]
  categories: string[]
  brand: string | null
}

// ====================================================================
//  1. sitemap
// ====================================================================
async function crawlSitemap() {
  const xml = await fetchText(`${ORIGIN}/sitemap.xml`)
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  const productSlugs = new Set<string>()
  const categorySlugs = new Set<string>()
  const blogSlugs = new Set<string>()
  for (const loc of locs) {
    const p = loc.replace(`${ORIGIN}/`, "").replace(/\/$/, "")
    if (p.startsWith("product/")) productSlugs.add(decodeURIComponent(p.slice("product/".length)))
    else if (p.startsWith("category/")) categorySlugs.add(decodeURIComponent(p.slice("category/".length)))
    else if (p.startsWith("blog/details/")) blogSlugs.add(decodeURIComponent(p.slice("blog/details/".length)))
  }
  return {
    productSlugs: [...productSlugs],
    categorySlugs: [...categorySlugs],
    blogSlugs: [...blogSlugs],
  }
}

// ====================================================================
//  2. homepage — nav, cards, banners, testimonials, rails
// ====================================================================
type HomeData = {
  nav: NavSection[]
  navSlugParent: Map<string, string | null>
  navSlugSet: Set<string>
  featuredCategories: { slug: string; image: string }[]
  occasionCards: { label: string; slug: string; image: string }[]
  giftForCards: { label: string; slug: string; image: string }[]
  heroBanners: { src: string; alt: string; href: string }[]
  testimonials: { author: string; text: string; image: string | null }[]
  rails: { title: string; viewAllSlug?: string; productSlugs: string[] }[]
}

async function scrapeHome(): Promise<HomeData> {
  const html = await fetchText(`${ORIGIN}/`)
  const $ = cheerio.load(html)

  // -- nav / mega-menu --
  const nav: NavSection[] = []
  const navSlugParent = new Map<string, string | null>()
  const navSlugSet = new Set<string>()
  $("nav.main-nav ul.menu > li").each((_, li) => {
    const $li = $(li)
    const $a = $li.children("a").first()
    const title = clean($a.text())
    if (!title) return
    const href = $a.attr("href") ?? ""
    const sectionSlug = href.includes("/category/")
      ? decodeURIComponent(href.split("/category/")[1].replace(/\/$/, ""))
      : undefined
    if (sectionSlug) {
      navSlugSet.add(sectionSlug.toLowerCase())
      navSlugParent.set(sectionSlug.toLowerCase(), null)
    }
    const groups: NavGroup[] = []
    $li.find("ul.megamenu > li.megamenu-item").each((__, g) => {
      const $g = $(g)
      const gtitle = clean($g.find("h4.menu-title").first().text())
      const items: NavLink[] = []
      $g.find("ul > li > a").each((___, il) => {
        const $il = $(il)
        const label = clean($il.text())
        const ihref = $il.attr("href") ?? ""
        if (!label || !ihref.includes("/category/")) return
        const islug = decodeURIComponent(ihref.split("/category/")[1].replace(/\/$/, ""))
        items.push({ label, slug: islug })
        navSlugSet.add(islug.toLowerCase())
        if (!navSlugParent.has(islug.toLowerCase()))
          navSlugParent.set(islug.toLowerCase(), sectionSlug ?? null)
      })
      if (items.length) groups.push({ title: gtitle || "Links", items })
    })
    nav.push(sectionSlug ? { title, slug: sectionSlug, groups } : { title, slug: undefined, groups })
  })

  // -- featured top-level categories (icons) --
  const featuredCategories: { slug: string; image: string }[] = []
  $("section.top-category .category-card, section.category.style-1 .category-card").each((_, a) => {
    const href = $(a).attr("href") ?? ""
    if (!href.includes("/category/")) return
    const slug = decodeURIComponent(href.split("/category/")[1].replace(/\/$/, ""))
    const image = $(a).find("img").attr("data-src") || $(a).find("img").attr("src") || ""
    if (slug && image && !featuredCategories.some((c) => c.slug === slug))
      featuredCategories.push({ slug, image })
  })

  // -- round category sliders: occasions + gift-for --
  const parseCards = (sel: string) => {
    const out: { label: string; slug: string; image: string }[] = []
    $(sel)
      .find("a.category-card")
      .each((_, a) => {
        const href = $(a).attr("href") ?? ""
        if (!href.includes("/category/")) return
        const slug = decodeURIComponent(href.split("/category/")[1].replace(/\/$/, ""))
        const label = clean($(a).find(".category-info p").text()) || slug
        const image = $(a).find("img").attr("data-src") || $(a).find("img").attr("src") || ""
        out.push({ label, slug, image })
      })
    return out
  }
  const occasionCards = parseCards(".category-slider-two")
  const giftForCards = parseCards(".category-slider-one")

  // -- hero banners --
  const heroBanners: { src: string; alt: string; href: string }[] = []
  $("section.hero .swiper-slide").each((_, s) => {
    const $s = $(s)
    const $img = $s.find("img").first()
    const src = $img.attr("data-src") || $img.attr("src") || ""
    if (!src) return
    const alt = clean($img.attr("alt") ?? "")
    let href = $s.find("a").first().attr("href") ?? "#"
    href = href.replace(ORIGIN, "")
    heroBanners.push({ src, alt, href })
  })

  // -- testimonials --
  const testimonials: { author: string; text: string; image: string | null }[] = []
  $(".testimonial-card").each((_, c) => {
    const $c = $(c)
    const text = clean($c.find(".testimonial-text").text())
    const author = clean($c.find(".testimonial-info h5").text())
    const image = $c.find(".testimonial-author-thumbnail img").attr("src") || null
    if (text) testimonials.push({ author: author || "Radian Customer", text, image })
  })

  // -- product rails --
  const rails: { title: string; viewAllSlug?: string; productSlugs: string[] }[] = []
  $("section.product-section").each((_, sec) => {
    const $sec = $(sec)
    const title = clean($sec.find(".section-head .title, .section-head-text .title").first().text())
    if (!title) return
    const viewAll = $sec.find("a.sec-btn").attr("href") ?? ""
    const viewAllSlug = viewAll.includes("/category/")
      ? decodeURIComponent(viewAll.split("/category/")[1].replace(/\/$/, ""))
      : undefined
    const slugs: string[] = []
    const roots = [$sec, $sec.next(), $sec.next().next(), $sec.next().next().next()]
    for (const $root of roots) {
      $root.find('a[href*="/product/"]').each((__, a) => {
        const href = $(a).attr("href") ?? ""
        const s = decodeURIComponent(href.split("/product/")[1]?.replace(/[/?].*$/, "") ?? "")
        if (s && !slugs.includes(s)) slugs.push(s)
      })
      if (slugs.length) break
    }
    if (slugs.length) rails.push({ title, viewAllSlug, productSlugs: slugs })
  })

  return {
    nav,
    navSlugParent,
    navSlugSet,
    featuredCategories,
    occasionCards,
    giftForCards,
    heroBanners,
    testimonials,
    rails,
  }
}

// ====================================================================
//  3. categories
// ====================================================================
type CategoryRecord = {
  id: number
  name: string
  slug: string
  image: string | null
  parentSlug: string | null
  resultCount: number
  type: "category" | "filter"
}

async function scrapeCategories(slugs: string[], home: HomeData): Promise<CategoryRecord[]> {
  const out: CategoryRecord[] = []
  let id = 1
  const featuredMap = new Map(home.featuredCategories.map((c) => [c.slug.toLowerCase(), c.image]))
  for (const slug of slugs) {
    const html = await fetchText(`${ORIGIN}/category/${encodeURIComponent(slug)}`)
    let name = slug
    let resultCount = 0
    if (html) {
      const $ = cheerio.load(html)
      name =
        clean($("h1.breadcrumb-title").first().text()) ||
        clean($("h1.page-title").first().text()) ||
        slug
      const m =
        html.match(/of\s*<[^>]*>?\s*([\d,]+)\s*results/i) ||
        html.match(/of\s+([\d,]+)\s+results/i) ||
        html.match(/\d+\s*[-–]\s*\d+\s*of\s+([\d,]+)/i)
      if (m) resultCount = parseInt(m[1].replace(/,/g, ""), 10) || 0
    }
    const key = slug.toLowerCase()
    const isReal = home.navSlugSet.has(key) || featuredMap.has(key)
    const image = featuredMap.get(key) ?? null
    if (image) registerImage(image, `src/assets/images/categories/${slugify(slug)}.${extOf(image)}`)
    const parentSlug = home.navSlugParent.has(key) ? home.navSlugParent.get(key)! : null
    out.push({
      id: id++,
      name: decodeEntities(name),
      slug,
      image,
      parentSlug,
      resultCount,
      type: isReal ? "category" : "filter",
    })
    if (id % 20 === 0) console.log(`  categories ${id}/${slugs.length}`)
  }
  return out
}

// ====================================================================
//  4. products
// ====================================================================
function firstJsonObject(src: string, fromIndex: number): string | null {
  let depth = 0
  let start = -1
  for (let i = fromIndex; i < src.length; i++) {
    const ch = src[i]
    if (ch === "{") {
      if (depth === 0) start = i
      depth++
    } else if (ch === "}") {
      depth--
      if (depth === 0 && start >= 0) return src.slice(start, i + 1)
    }
  }
  return null
}

async function scrapeProducts(slugs: string[]): Promise<ProductRecord[]> {
  const out: ProductRecord[] = []
  let id = 1
  for (const slug of slugs) {
    const html = await fetchText(`${ORIGIN}/product/${encodeURIComponent(slug)}`)
    if (!html) {
      console.warn(`  ! skipped product ${slug}`)
      continue
    }
    const $ = cheerio.load(html)

    // ld+json Product
    let ld: Record<string, unknown> = {}
    $('script[type="application/ld+json"]').each((_, s) => {
      const raw = $(s).contents().text()
      try {
        const parsed = JSON.parse(raw)
        if (parsed && parsed["@type"] === "Product") ld = parsed
      } catch {
        /* ignore */
      }
    })

    // GA4 viewItemData
    let ga: Record<string, unknown> = {}
    const gi = html.indexOf("viewItemData")
    if (gi >= 0) {
      const objStr = firstJsonObject(html, gi)
      if (objStr) {
        try {
          ga = JSON.parse(objStr)
        } catch {
          /* ignore */
        }
      }
    }
    const gaItem = (ga.item ?? {}) as Record<string, unknown>

    const name = decodeEntities(clean((ld.name as string) || (gaItem.item_name as string) || slug))
    const sku = clean((ld.sku as string) || (gaItem.item_id as string) || name)
    const price =
      Number(gaItem.price) ||
      Number((ld as { offers?: { price?: unknown } }).offers?.price) ||
      Number($('meta[property="product:price:amount"]').attr("content")) ||
      0
    const discount = Number(gaItem.discount) || 0
    const originalPrice = discount > 0 ? price + discount : null

    // categories path from GA4 item_category*
    const categories: string[] = []
    for (let i = 1; i <= 60; i++) {
      const k = i === 1 ? "item_category" : `item_category${i}`
      const v = gaItem[k]
      if (typeof v === "string" && v.trim()) categories.push(decodeEntities(v.trim()))
    }

    // gallery
    const images: string[] = []
    $(".product-single-swiper .swiper-slide img, .pd-details-gallery .swiper-slide img").each(
      (_, im) => {
        const src = $(im).attr("data-src") || $(im).attr("data-zoom-image") || ""
        if (src && src.startsWith("http") && !images.includes(src)) images.push(src)
      },
    )
    const primary =
      (ld.image as string) ||
      $('meta[property="og:image"]').attr("content") ||
      images[0] ||
      ""
    if (primary && !images.includes(primary)) images.unshift(primary)

    // specification table
    const specification: { item: string; quantity: string }[] = []
    $(".pd-menu-2 table tr, .section.pd-menu-2 table tr").each((_, tr) => {
      const tds = $(tr).find("td")
      if (tds.length < 2) return
      const item = clean($(tds[0]).text())
      const quantity = clean($(tds[1]).text())
      if (!item || /^item$/i.test(item)) return
      specification.push({ item, quantity })
    })

    // product details rich HTML -> TipTap
    const detailsHtml =
      $(".pd-menu-1 .product-tabs-content").first().html() ||
      $(".section.pd-menu-1 .product-tabs-content").first().html() ||
      ""
    const content = htmlToTipTap(detailsHtml)

    const keywords = ($('meta[name="keywords"]').attr("content") || "")
      .split(",")
      .map((k) => clean(k))
      .filter(Boolean)

    const description = decodeEntities(
      clean(
        (ld.description as string) ||
          $('meta[name="description"]').attr("content") ||
          "",
      ),
    )

    const dhakaCityOnly = $(".dhaka-city-only").length > 0

    let brand: string | null =
      clean(
        ((ld as { brand?: { name?: string } }).brand?.name ?? "") ||
          $('meta[property="product:brand"]').attr("content") ||
          "",
      ) || null
    if (brand && /^fejmo$/i.test(brand)) brand = null

    const ratingMark = parseFloat(clean($(".avg-mark").first().text())) || 0
    const reviewMatch = clean($(".rating-reviews").first().text()).match(/(\d+)/)
    const reviewCount = reviewMatch ? parseInt(reviewMatch[1], 10) : 0

    // register images
    images.forEach((url, i) => {
      registerImage(url, `src/assets/images/products/${slugify(sku)}-${i + 1}.${extOf(url)}`)
    })

    out.push({
      id: id++,
      sku,
      name,
      slug,
      price,
      originalPrice,
      discount,
      currency: "BDT",
      rating: ratingMark,
      reviewCount,
      dhakaCityOnly,
      image: primary || images[0] || "",
      images,
      description,
      content,
      specification,
      keywords,
      categories,
      brand,
    })
    if (id % 25 === 0) console.log(`  products ${id}/${slugs.length}`)
  }
  return out
}

// ====================================================================
//  5. blogs
// ====================================================================
type BlogRecord = {
  id: number
  title: string
  slug: string
  excerpt: string
  image: string
  date: string
  content: unknown | null
  keywords: string[]
}

async function scrapeBlogs(slugs: string[]): Promise<BlogRecord[]> {
  const out: BlogRecord[] = []
  let id = 1
  for (const slug of slugs) {
    const html = await fetchText(`${ORIGIN}/blog/details/${encodeURIComponent(slug)}`)
    if (!html) continue
    const $ = cheerio.load(html)
    const $post = $(".post-single").first()
    const title = decodeEntities(
      clean($post.find(".post-title").first().text() || $("h1.page-title").first().text() || slug),
    )
    const date = clean($post.find(".post-date").first().text())
    const image =
      $post.find(".post-media img").attr("data-src") ||
      $post.find(".post-media img").attr("src") ||
      $('meta[property="og:image"]').attr("content") ||
      ""
    const bodyHtml = $post.find(".post-content").first().html() || ""
    const content = htmlToTipTap(bodyHtml)
    const excerpt = decodeEntities(clean($post.find(".post-content p").first().text())).slice(0, 240)
    const keywords = ($('meta[name="keywords"]').attr("content") || "")
      .split(",")
      .map((k) => clean(k))
      .filter(Boolean)
    if (image) registerImage(image, `src/assets/images/blog/${slugify(slug).slice(0, 60)}.${extOf(image)}`)
    out.push({ id: id++, title, slug, excerpt, image, date, content, keywords })
  }
  return out
}

// ====================================================================
//  6. faq
// ====================================================================
async function scrapeFaqs(): Promise<{ id: number; question: string; answer: string }[]> {
  const html = await fetchText(`${ORIGIN}/faq`)
  const $ = cheerio.load(html)
  const out: { id: number; question: string; answer: string }[] = []
  let id = 1
  $(".card").each((_, card) => {
    const $card = $(card)
    const question = decodeEntities(clean($card.find(".card-header a").first().text()))
    const answer = decodeEntities(
      clean($card.find(".card-body").first().text()),
    ).replace(/\s*([📞💬📧])\s*/g, "\n$1 ").trim()
    if (question && answer) out.push({ id: id++, question, answer })
  })
  return out
}

// ====================================================================
//  7. cms pages  (/page/<slug>)
// ====================================================================
const CMS_SLUGS = [
  "about-us",
  "privacy-policy",
  "terms-conditions",
  "shipping-policy",
  "return-refund-policy",
]

async function scrapeCmsPages(): Promise<
  { slug: string; title: string; content: unknown | null }[]
> {
  const out: { slug: string; title: string; content: unknown | null }[] = []
  for (const slug of CMS_SLUGS) {
    const html = await fetchText(`${ORIGIN}/page/${slug}`)
    if (!html) continue
    const $ = cheerio.load(html)
    const title = decodeEntities(
      clean($(".page-title").first().text() || $("h1").first().text() || slug),
    )
    const bodyHtml =
      $(".page-content .content-title-section").first().html() ||
      $(".page-content .container").first().html() ||
      $(".page-content").first().html() ||
      ""
    out.push({ slug, title, content: htmlToTipTap(bodyHtml) })
  }
  return out
}

// ====================================================================
//  serialisation
// ====================================================================
const j = (v: unknown) => JSON.stringify(v, null, 2)
const banner = `/* AUTO-GENERATED by scripts/scrape.ts — wayfinder ticket 11. Do not edit by hand. */`

function writeData(file: string, contents: string) {
  writeFileSync(join(DATA_DIR, file), contents.trimStart() + "\n")
  console.log(`  wrote src/data/${file}`)
}

async function main() {
  console.log("1/6 sitemap …")
  const { productSlugs, categorySlugs, blogSlugs } = await crawlSitemap()
  console.log(`  ${productSlugs.length} products, ${categorySlugs.length} categories, ${blogSlugs.length} blogs`)

  console.log("2/6 homepage …")
  const home = await scrapeHome()
  console.log(
    `  nav ${home.nav.length} sections, ${home.testimonials.length} testimonials, ${home.rails.length} rails, ${home.occasionCards.length} occasion + ${home.giftForCards.length} gift-for cards`,
  )

  console.log("3/6 categories …")
  const categories = await scrapeCategories(categorySlugs, home)

  console.log("4/6 products …")
  // sitemap misses a few live products that the homepage rails / hero link to
  const extraSlugs = [
    ...home.rails.flatMap((r) => r.productSlugs),
    ...home.heroBanners
      .filter((b) => b.href.includes("/product/"))
      .map((b) => decodeURIComponent(b.href.split("/product/")[1].replace(/[/?].*$/, ""))),
  ].filter((s) => s && !productSlugs.includes(s))
  const allProductSlugs = [...productSlugs, ...new Set(extraSlugs)]
  console.log(`  +${new Set(extraSlugs).size} extra slugs from homepage`)
  const products = await scrapeProducts(allProductSlugs)

  console.log("5/6 blogs …")
  const blogs = await scrapeBlogs(blogSlugs)

  console.log("6/6 faq …")
  const faqs = await scrapeFaqs()

  console.log("7/7 cms pages …")
  const sitePages = await scrapeCmsPages()

  // register hero / card / testimonial images
  home.heroBanners.forEach((b, i) =>
    registerImage(b.src, `src/assets/images/banners/hero-${i + 1}.${extOf(b.src)}`),
  )
  home.occasionCards.forEach((c) =>
    registerImage(c.image, `src/assets/images/occasions/${slugify(c.slug)}.${extOf(c.image)}`),
  )
  home.giftForCards.forEach((c) =>
    registerImage(c.image, `src/assets/images/gift-for/${slugify(c.slug)}.${extOf(c.image)}`),
  )
  home.testimonials.forEach((t, i) => {
    if (t.image) registerImage(t.image, `src/assets/images/testimonials/${i + 1}.${extOf(t.image)}`)
  })

  // ---------------- nav.ts ----------------
  writeData(
    "nav.ts",
    `${banner}
import type { NavSection } from "./types"

/** Header mega-menu, scraped from the live homepage nav. */
export const NAV_SECTIONS: NavSection[] = ${j(home.nav.map((s) => (s.slug === undefined ? { title: s.title, groups: s.groups } : s)))}
`,
  )

  // ---------------- categories.ts ----------------
  const subCats = home.nav
    .find((s) => s.slug === "flowers")
    ?.groups.flatMap((g) => g.items)
    .slice(0, 12)
    .map((it, i) => ({ id: i + 1, name: it.label, slug: it.slug })) ?? []
  writeData(
    "categories.ts",
    `${banner}
import type { Category, SubCategory } from "./types"

/** Every /category/<slug> URL resolves from this array. */
export const CATEGORIES: Category[] = ${j(categories)}

export const getCategoryBySlug = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase())

/** Legacy view alias for the homepage subcategory strip. */
export const SUB_CATEGORIES: SubCategory[] = ${j(subCats)}
`,
  )

  // ---------------- banners.ts ----------------
  const heroBanners = home.heroBanners.map((b, i) => ({ id: i + 1, src: b.src, alt: b.alt, href: b.href }))
  const gridItems = home.heroBanners
    .filter((b) => b.href.includes("/category/"))
    .map((b, i) => ({ id: i + 1, src: b.src, alt: b.alt || "", href: b.href }))
  const roundCats = home.occasionCards.map((c, i) => ({
    id: i + 1,
    name: c.label,
    image: c.image,
    slug: c.slug,
  }))
  writeData(
    "banners.ts",
    `${banner}
import type { Banner, BannerGridItem, RoundCategory } from "./types"

/** Homepage hero slider. */
export const BANNERS: Banner[] = ${j(heroBanners.length ? heroBanners : [{ id: 1, src: "", alt: "", href: "/" }])}

/** Secondary banner grid. */
export const BANNER_GRID_ITEMS: BannerGridItem[] = ${j(gridItems)}

/** Round "shop by occasion" category row. */
export const ROUND_CATEGORIES: RoundCategory[] = ${j(roundCats)}
`,
  )

  // ---------------- products.ts ----------------
  writeData(
    "products.ts",
    `${banner}
import type { Product } from "./types"

/** Full live catalogue scraped from radianbd.com (${products.length} products). */
export const PRODUCTS: Product[] = ${j(products)}

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug)

/** Products whose category / tag path contains the given category name (case-insensitive). */
export const getProductsByCategory = (categoryName: string): Product[] => {
  const needle = categoryName.toLowerCase()
  return PRODUCTS.filter((p) => p.categories.some((c) => c.toLowerCase() === needle))
}
`,
  )

  // ---------------- testimonials.ts ----------------
  const testimonials = home.testimonials.map((t, i) => ({
    id: i + 1,
    author: t.author,
    text: t.text,
    rating: 0,
    image: t.image,
  }))
  writeData(
    "testimonials.ts",
    `${banner}
import type { Testimonial } from "./types"

export const TESTIMONIALS: Testimonial[] = ${j(testimonials)}
`,
  )

  // ---------------- blogs.ts ----------------
  writeData(
    "blogs.ts",
    `${banner}
import type { BlogPost } from "./types"

/** All live blog posts, body converted to TipTap JSON. */
export const BLOG_POSTS: BlogPost[] = ${j(blogs)}

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug)
`,
  )

  // ---------------- faq.ts ----------------
  writeData(
    "faq.ts",
    `${banner}
import type { Faq } from "./types"

export const FAQS: Faq[] = ${j(faqs)}
`,
  )

  // ---------------- pages.ts ----------------
  writeData(
    "pages.ts",
    `${banner}
import type { SitePage } from "./types"

/** Static CMS pages served at /page/<slug>, body converted to TipTap JSON. */
export const SITE_PAGES: SitePage[] = ${j(sitePages)}

export const getSitePageBySlug = (slug: string): SitePage | undefined =>
  SITE_PAGES.find((p) => p.slug === slug)
`,
  )

  // ---------------- home.ts ----------------
  const occasionCards = home.occasionCards.map((c, i) => ({
    id: i + 1,
    label: c.label,
    slug: c.slug,
    image: c.image,
  }))
  const giftForCards = home.giftForCards.map((c, i) => ({
    id: i + 1,
    label: c.label,
    slug: c.slug,
    image: c.image,
  }))
  const knownSlugs = new Set(products.map((p) => p.slug))
  const rails = home.rails.map((r, i) => ({
    id: i + 1,
    title: r.title,
    ...(r.viewAllSlug ? { viewAllSlug: r.viewAllSlug } : {}),
    productSlugs: r.productSlugs.filter((s) => knownSlugs.has(s)),
  }))
  const paymentIcons = [
    {
      id: 1,
      src: "https://app-area.radianbd.com/company_logo/cRxqA1720483781.png",
      alt: "Accepted payment methods",
    },
  ]
  writeData(
    "home.ts",
    `${banner}
import type { GiftForCard, OccasionCard, PaymentIcon, ProductRail } from "./types"

/** "Shop by occasion" cards. */
export const OCCASION_CARDS: OccasionCard[] = ${j(occasionCards)}

/** "Gift for everyone" recipient cards. */
export const GIFT_FOR_CARDS: GiftForCard[] = ${j(giftForCards)}

/** Homepage product carousels. \`productSlugs\` resolve against PRODUCTS. */
export const PRODUCT_RAILS: ProductRail[] = ${j(rails)}

/** SSLCommerz-style aggregate payment strip. */
export const PAYMENT_ICONS: PaymentIcon[] = ${j(paymentIcons)}
`,
  )

  // ---------------- _image-manifest.json ----------------
  const sorted = Object.fromEntries(Object.entries(imageManifest).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(join(DATA_DIR, "_image-manifest.json"), j(sorted) + "\n")
  console.log(`  wrote src/data/_image-manifest.json (${Object.keys(sorted).length} images)`)

  console.log("\nDONE")
  console.log(
    `  products=${products.length} categories=${categories.length} blogs=${blogs.length} faqs=${faqs.length} testimonials=${testimonials.length} images=${Object.keys(sorted).length} requests=${requestCount}`,
  )
  const noContent = products.filter((p) => !p.content).length
  const noImages = products.filter((p) => p.images.length === 0).length
  console.log(`  products without rich content=${noContent}, without images=${noImages}`)
}

await main()
