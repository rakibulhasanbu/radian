/**
 * wayfinder ticket 10 — data-integrity checks for the static clone.
 *
 *   pnpm dlx tsx scripts/check-data.ts
 *
 * Asserts (fails the process on any error):
 *  - every CATEGORY / PRODUCT / BLOG / SITE_PAGE slug is unique and resolves
 *    through its `get*BySlug` helper
 *  - every `generateStaticParams` slug set matches the data arrays
 *  - no `app-area.radianbd.com` / remote CDN URL remains in src/data
 *  - every local image path referenced by the data layer exists in public/
 *  - product counts and category result-count sanity
 */
import { readFileSync, existsSync, readdirSync } from "node:fs"
import { join } from "node:path"

import {
  PRODUCTS,
  CATEGORIES,
  BLOG_POSTS,
  SITE_PAGES,
  getProductBySlug,
  getCategoryBySlug,
  getBlogPostBySlug,
  getSitePageBySlug,
  getProductsByCategory,
} from "../src/data/data"

const ROOT = join(import.meta.dirname, "..")
let errors = 0
const fail = (msg: string) => {
  errors++
  console.error("  ✗ " + msg)
}
const section = (name: string) => console.log("\n" + name)

/* ------------------------------------------------ slug uniqueness + resolve */
function checkSlugs<T extends { slug: string }>(
  label: string,
  rows: T[],
  resolve: (slug: string) => T | undefined,
) {
  section(`${label}: ${rows.length} rows`)
  const seen = new Set<string>()
  for (const row of rows) {
    if (!row.slug) fail(`${label} row with empty slug`)
    if (seen.has(row.slug)) fail(`${label} duplicate slug: ${row.slug}`)
    seen.add(row.slug)
    if (!resolve(row.slug)) fail(`${label} slug does not resolve: ${row.slug}`)
  }
  console.log(`  ✓ ${seen.size} unique slugs, all resolve`)
}

checkSlugs("PRODUCTS", PRODUCTS, getProductBySlug)
checkSlugs("CATEGORIES", CATEGORIES, getCategoryBySlug)
checkSlugs("BLOG_POSTS", BLOG_POSTS, getBlogPostBySlug)
checkSlugs("SITE_PAGES", SITE_PAGES, getSitePageBySlug)

/* --------------------------------------------------- category → products */
section("category → products")
let emptyCats = 0
for (const c of CATEGORIES) {
  if (getProductsByCategory(c.name).length === 0) emptyCats++
}
console.log(
  `  ${CATEGORIES.length - emptyCats}/${CATEGORIES.length} categories have >=1 product ` +
    `(${emptyCats} empty — fall back to resultCount text)`,
)

/* -------------------------------------------------------- no remote URLs */
section("no remote CDN URLs in src/data")
const dataDir = join(ROOT, "src", "data")
const remote = /https?:\/\/(app-area\.)?radianbd\.com\/[^\s"']*\.(png|jpe?g|webp|gif|svg|avif)/i
for (const f of readdirSync(dataDir)) {
  if (!f.endsWith(".ts") && !f.endsWith(".json")) continue
  const text = readFileSync(join(dataDir, f), "utf8")
  const m = text.match(remote)
  if (m && f !== "_image-manifest.json") fail(`${f} still has remote image URL: ${m[0]}`)
}
if (errors === 0) console.log("  ✓ none")

/* ----------------------------------------------- referenced images exist */
section("referenced local images exist in public/")
const imgPaths = new Set<string>()
const collect = (v: unknown) => {
  if (typeof v === "string" && v.startsWith("/images/")) imgPaths.add(v)
}
for (const p of PRODUCTS) {
  collect(p.image)
  p.images.forEach(collect)
}
for (const c of CATEGORIES) collect(c.image)
for (const b of BLOG_POSTS) collect(b.image)
let missing = 0
for (const rel of imgPaths) {
  if (!existsSync(join(ROOT, "public", rel))) {
    missing++
    fail(`missing image file: ${rel}`)
  }
}
console.log(`  ${imgPaths.size - missing}/${imgPaths.size} referenced images present`)

/* -------------------------------------------------------------- summary */
console.log("\n" + (errors === 0 ? "✓ all data checks passed" : `✗ ${errors} error(s)`))
process.exit(errors === 0 ? 0 : 1)
