/**
 * Single entry point for all site content.
 *
 *   import { PRODUCTS, CATEGORIES, type Product } from "@/data/data"
 *
 * Each domain lives in its own file under `src/data/`; this barrel re-exports
 * everything. Content is seeded now and replaced with the full scraped live
 * catalogue + local asset paths by the scraper (see .wayfinder ticket 11).
 */

export * from "./types"
export * from "./nav"
export * from "./categories"
export * from "./banners"
export * from "./products"
export * from "./testimonials"
export * from "./blogs"
export * from "./faq"
export * from "./pages"
export * from "./footer"
export * from "./home"
