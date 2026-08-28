/**
 * Shared data-layer types for the radianbd.com clone.
 *
 * All site content lives in typed arrays under `src/data/*` and is re-exported
 * from `src/data/data.ts`. Rich free-form prose (product details, blog bodies)
 * is stored as TipTap / ProseMirror JSON in a `content` field and rendered
 * read-only through the shared `<RichText>` component. Everything else
 * (specification, keywords, category tags) stays as structured arrays.
 */

/** A TipTap (ProseMirror) document node. `null` when there is no rich content. */
export type TipTapContent = {
  type: string
  content?: TipTapContent[]
  text?: string
  marks?: { type: string; attrs?: Record<string, unknown> }[]
  attrs?: Record<string, unknown>
}

/* ------------------------------------------------------------------ nav ---- */

export type NavLink = { label: string; slug: string }
export type NavGroup = { title: string; items: NavLink[] }
export type NavSection = { title: string; slug?: string; groups: NavGroup[] }

/* ----------------------------------------------------------- categories ---- */

export type Category = {
  id: number
  name: string
  /** route key: /category/<slug> */
  slug: string
  /** menu / category icon; only top-level categories have one */
  image: string | null
  parentSlug: string | null
  /** "Showing 1-16 of <resultCount> results" */
  resultCount: number
  /** "filter" = colour / brand / best-selling / same-day alias URLs */
  type: "category" | "filter"
}

/* -------------------------------------------------------------- banners ---- */

export type Banner = { id: number; src: string; alt: string; href: string }

/* ------------------------------------------------------------- products ---- */

export type Product = {
  id: number
  /** GA4 item_id, e.g. "Rose 4" */
  sku: string
  name: string
  /** route key: /product/<slug> */
  slug: string
  /** net price paid, integer BDT */
  price: number
  /** price + discount when discounted, else null */
  originalPrice: number | null
  /** amount off in BDT, 0 when not discounted */
  discount: number
  currency: "BDT"
  rating: number
  reviewCount: number
  /** card badge "Dhaka City Only" */
  dhakaCityOnly: boolean
  /** primary image */
  image: string
  /** gallery, includes the primary image */
  images: string[]
  /** short plain-text summary (meta description) */
  description: string
  /** rich "Product Details" body */
  content: TipTapContent | null
  specification: { item: string; quantity: string }[]
  keywords: string[]
  /** full ancestor + tag path from GA4 item_category* */
  categories: string[]
  brand: string | null
}

/** A titled product carousel on the homepage. */
export type ProductRail = {
  id: number
  title: string
  viewAllSlug?: string
  productSlugs: string[]
}

/* --------------------------------------------------------- testimonials ---- */

export type Testimonial = {
  id: number
  author: string
  text: string
  rating: number
  image: string | null
}

/* ---------------------------------------------------------------- blog ---- */

export type BlogPost = {
  id: number
  title: string
  /** route key: /blog/details/<slug> */
  slug: string
  excerpt: string
  image: string
  /** display string, e.g. "23 Jul, 2025" */
  date: string
  content: TipTapContent | null
  keywords: string[]
}

/* -------------------------------------------------------------- footer ---- */

export type FooterLink = { label: string; href: string }
export type FooterGroup = { title: string; links: FooterLink[] }
export type FooterContact = {
  address: string
  phone: string
  email: string
  facebook: string
  instagram: string
}

/* ----------------------------------------------------------------- faq ---- */

export type Faq = { id: number; question: string; answer: string }

/* --------------------------------------------------------- cms pages ---- */

/** A static CMS page served at /page/<slug> (about-us, privacy-policy, ...). */
export type SitePage = {
  slug: string
  title: string
  content: TipTapContent | null
}

/* --------------------------------------------------------- home cards ---- */

export type OccasionCard = { id: number; label: string; slug: string; image: string }
export type GiftForCard = { id: number; label: string; slug: string; image: string }
export type PaymentIcon = { id: number; src: string; alt: string }

/** Hero trust strip item — icon key resolves to a Lucide icon in the view. */
export type HeroBadge = {
  id: number
  /** lucide icon key: "flower" | "truck" | "shield" | "heart" */
  icon: "flower" | "truck" | "shield" | "heart"
  title: string
}

/** "Shop by category" showcase block — image + heading + sub-category links. */
export type CategoryShowcaseItem = {
  id: number
  label: string
  slug: string
  image: string
  links: { label: string; slug: string }[]
}

/* ------------------------------------------------- legacy view aliases ---- */
/* Used by the existing homepage components; kept until those are refactored. */

export type BannerGridItem = Banner
export type SubCategory = { id: number; name: string; slug: string }
