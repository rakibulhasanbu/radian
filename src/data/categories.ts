import type { Category, SubCategory } from "./types"

const catImg = (n: 1 | 2) =>
  n === 1
    ? "https://app-area.radianbd.com/category_images/uXrxI1777092968.png"
    : "https://app-area.radianbd.com/category_images/gxYhb1753351799.png"

/**
 * Every /category/<slug> URL resolves from this one array. `type: "category"`
 * for the ~25 real categories; `type: "filter"` for colour / brand /
 * best-selling / same-day alias URLs. Scraper (ticket 11) fills the full set.
 */
export const CATEGORIES: Category[] = [
  { id: 1, name: "Mother's Day", slug: "mothers-day", image: catImg(1), parentSlug: null, resultCount: 40, type: "category" },
  { id: 2, name: "Valentine's Day", slug: "valentines-day", image: catImg(2), parentSlug: null, resultCount: 35, type: "category" },
  { id: 3, name: "Flowers", slug: "flowers", image: catImg(1), parentSlug: null, resultCount: 248, type: "category" },
  { id: 4, name: "Chocolate", slug: "chocolate", image: catImg(2), parentSlug: null, resultCount: 96, type: "category" },
  { id: 5, name: "Balloons", slug: "balloons", image: catImg(1), parentSlug: null, resultCount: 72, type: "category" },
  { id: 6, name: "Combos", slug: "combos", image: catImg(2), parentSlug: null, resultCount: 110, type: "category" },
  { id: 7, name: "Gifts", slug: "gifts", image: catImg(1), parentSlug: null, resultCount: 130, type: "category" },
  { id: 8, name: "Moments & Memories", slug: "moments-memories", image: catImg(2), parentSlug: null, resultCount: 54, type: "category" },
  { id: 9, name: "All Flowers", slug: "all-flowers", image: null, parentSlug: "flowers", resultCount: 248, type: "category" },
  { id: 10, name: "Bridal Bouquets", slug: "Bridal-Bouquets", image: null, parentSlug: "flowers", resultCount: 22, type: "category" },
  { id: 11, name: "Hand Bouquets", slug: "Hand-Bouquets", image: null, parentSlug: "flowers", resultCount: 61, type: "category" },
  { id: 12, name: "Boxed Flowers", slug: "boxed-flowers", image: null, parentSlug: "flowers", resultCount: 44, type: "category" },
  { id: 13, name: "Basket Arrangements", slug: "Basket-Arrangements", image: null, parentSlug: "flowers", resultCount: 18, type: "category" },
  { id: 14, name: "Birthday", slug: "birthday", image: null, parentSlug: null, resultCount: 88, type: "category" },
  { id: 15, name: "Anniversary", slug: "Anniversary", image: null, parentSlug: null, resultCount: 47, type: "category" },
  { id: 16, name: "For Him", slug: "For-Him", image: null, parentSlug: "gifts", resultCount: 39, type: "category" },
  { id: 17, name: "For Her", slug: "For-Her", image: null, parentSlug: "gifts", resultCount: 52, type: "category" },
  { id: 18, name: "Chocolate Hampers", slug: "Chocolate-Hampers", image: null, parentSlug: "chocolate", resultCount: 24, type: "category" },
  { id: 19, name: "Red Flowers", slug: "Red-Flowers", image: null, parentSlug: "flowers", resultCount: 71, type: "filter" },
  { id: 20, name: "Best Selling", slug: "best-selling", image: null, parentSlug: null, resultCount: 40, type: "filter" },
]

export const getCategoryBySlug = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase())

/** Legacy view alias for the homepage subcategory strip. */
export const SUB_CATEGORIES: SubCategory[] = [
  { id: 1, name: "Best Selling Flowers", slug: "flowers-best-selling" },
  { id: 2, name: "Bridal Bouquets", slug: "Bridal-Bouquets" },
  { id: 3, name: "Hand Bouquets", slug: "Hand-Bouquets" },
  { id: 4, name: "Luxury Flower Boxes", slug: "boxed-flowers" },
  { id: 5, name: "Basket Arrangements", slug: "Basket-Arrangements" },
  { id: 6, name: "Same Day Delivery", slug: "same-day-delivery" },
  { id: 7, name: "Corporate Flowers", slug: "Corporate-Bouquet" },
  { id: 8, name: "Artificial Flowers", slug: "Artificial-Flowers" },
  { id: 9, name: "Birthday Flowers", slug: "birthday" },
  { id: 10, name: "Anniversary Flowers", slug: "Anniversary" },
  { id: 11, name: "Get Well Soon", slug: "Get-Well-Soon" },
  { id: 12, name: "Bridal Bouquets", slug: "Bridal-Bouquets" },
]
