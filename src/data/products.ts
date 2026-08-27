import type { Product } from "./types"

/**
 * Seed product catalogue. Replaced wholesale by the scraper
 * (see .wayfinder ticket 11) with the full ~201-product live catalogue and
 * local asset paths. Shapes here match the real records.
 */

const img = "https://app-area.radianbd.com/productImages/ysbuP1776579396.png"

const seed = (
  p: Pick<Product, "id" | "sku" | "name" | "slug" | "price" | "categories"> &
    Partial<Product>,
): Product => ({
  originalPrice: null,
  discount: 0,
  currency: "BDT",
  rating: 0,
  reviewCount: 0,
  dhakaCityOnly: true,
  image: img,
  images: [img],
  description: "",
  content: null,
  specification: [],
  keywords: [],
  brand: null,
  ...p,
})

export const PRODUCTS: Product[] = [
  seed({
    id: 1,
    sku: "Rose 1",
    name: "Luxury 100 Red Rose Personalized Mom Stand Bouquet",
    slug: "luxury-100-red-rose-personalized-mom-stand-bouquet",
    price: 10500,
    rating: 5,
    reviewCount: 12,
    categories: ["Flowers", "Hand Bouquets", "Roses"],
  }),
  seed({
    id: 2,
    sku: "Combo 2",
    name: "Beautiful Mixed Flower Arrangement in Gift Box",
    slug: "beautiful-mixed-flower-arrangement",
    price: 3500,
    originalPrice: 4200,
    discount: 700,
    rating: 4,
    reviewCount: 8,
    categories: ["Flowers", "Boxed Flowers"],
  }),
  seed({
    id: 3,
    sku: "Combo 3",
    name: "Premium Rose Bouquet with Chocolate Box",
    slug: "premium-rose-bouquet-chocolate-box",
    price: 2800,
    rating: 5,
    reviewCount: 25,
    categories: ["Combos", "Flowers Chocolates"],
  }),
  seed({
    id: 4,
    sku: "Bridal 4",
    name: "Elegant White Lily Bridal Bouquet",
    slug: "elegant-white-lily-bridal-bouquet",
    price: 5500,
    originalPrice: 6500,
    discount: 1000,
    rating: 4,
    reviewCount: 6,
    categories: ["Flowers", "Bridal Bouquets", "Lilies"],
  }),
  seed({
    id: 5,
    sku: "Balloon 5",
    name: "Colorful Balloon Bouquet with Teddy Bear",
    slug: "colorful-balloon-bouquet-teddy-bear",
    price: 1800,
    rating: 4,
    reviewCount: 18,
    categories: ["Balloons", "Balloons Teddy"],
  }),
  seed({
    id: 6,
    sku: "Combo 6",
    name: "Anniversary Special Combo — Flowers & Cake",
    slug: "anniversary-special-combo",
    price: 4200,
    rating: 5,
    reviewCount: 31,
    categories: ["Combos", "Occasions", "Anniversary"],
  }),
  seed({
    id: 7,
    sku: "Choco 7",
    name: "Luxury Chocolate Gift Hamper",
    slug: "luxury-chocolate-gift-hamper",
    price: 3200,
    originalPrice: 3800,
    discount: 600,
    rating: 4,
    reviewCount: 14,
    categories: ["Chocolates", "Chocolate Hampers"],
  }),
  seed({
    id: 8,
    sku: "Combo 8",
    name: "Birthday Surprise Box with Roses & Chocolates",
    slug: "birthday-surprise-box",
    price: 2500,
    rating: 5,
    reviewCount: 22,
    categories: ["Combos", "Occasions", "Birthday"],
  }),
  seed({
    id: 9,
    sku: "Rose 9",
    name: "50 Red Roses Hand Bouquet",
    slug: "50-red-roses-hand-bouquet",
    price: 6500,
    rating: 5,
    reviewCount: 9,
    categories: ["Flowers", "Hand Bouquets", "Roses", "Red Flowers"],
  }),
  seed({
    id: 10,
    sku: "Flower 10",
    name: "Pink & White Flower Basket Arrangement",
    slug: "pink-white-flower-basket",
    price: 2200,
    rating: 4,
    reviewCount: 17,
    categories: ["Flowers", "Basket Arrangements"],
  }),
]

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug)

/** Products whose category/tag path contains the given category name (case-insensitive). */
export const getProductsByCategory = (categoryName: string): Product[] => {
  const needle = categoryName.toLowerCase()
  return PRODUCTS.filter((p) =>
    p.categories.some((c) => c.toLowerCase() === needle),
  )
}
