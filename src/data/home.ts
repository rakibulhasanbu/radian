import type { GiftForCard, OccasionCard, PaymentIcon, ProductRail } from "./types"

const b = "https://app-area.radianbd.com/banner/78tOD1777197865.png"
const m = "https://app-area.radianbd.com/category_images/gxYhb1753351799.png"

/** "Shop by occasion" cards. */
export const OCCASION_CARDS: OccasionCard[] = [
  { id: 1, label: "Birthday Gifts", slug: "birthday", image: b },
  { id: 2, label: "Anniversary Gifts", slug: "Anniversary", image: b },
  { id: 3, label: "Gifts for Him", slug: "For-Him", image: b },
  { id: 4, label: "Gifts for Her", slug: "For-Her", image: b },
]

/** "Gift for everyone" recipient cards. */
export const GIFT_FOR_CARDS: GiftForCard[] = [
  { id: 1, label: "Women", slug: "For-Her", image: m },
  { id: 2, label: "Men", slug: "For-Him", image: m },
  { id: 3, label: "Sister", slug: "Best-Friend", image: m },
  { id: 4, label: "Husband", slug: "For-Him", image: m },
  { id: 5, label: "Wife", slug: "For-Her", image: m },
  { id: 6, label: "Father", slug: "Father", image: m },
  { id: 7, label: "Teacher", slug: "Boss", image: m },
  { id: 8, label: "Mother", slug: "Father", image: m },
  { id: 9, label: "Boss", slug: "Boss", image: m },
  { id: 10, label: "Best Friend", slug: "Best-Friend", image: m },
  { id: 11, label: "Brother", slug: "Brother", image: m },
]

/** Homepage product carousels. `productSlugs` resolve against PRODUCTS. */
export const PRODUCT_RAILS: ProductRail[] = [
  {
    id: 1,
    title: "Best Selling Flowers & Gifts",
    viewAllSlug: "best-selling",
    productSlugs: [
      "luxury-100-red-rose-personalized-mom-stand-bouquet",
      "beautiful-mixed-flower-arrangement",
      "premium-rose-bouquet-chocolate-box",
      "elegant-white-lily-bridal-bouquet",
      "colorful-balloon-bouquet-teddy-bear",
      "anniversary-special-combo",
      "luxury-chocolate-gift-hamper",
      "birthday-surprise-box",
      "50-red-roses-hand-bouquet",
      "pink-white-flower-basket",
    ],
  },
]

/** SSLCommerz-style aggregate payment strip. */
export const PAYMENT_ICONS: PaymentIcon[] = [
  { id: 1, src: "https://app-area.radianbd.com/company_logo/payment-methods.png", alt: "Accepted payment methods" },
]
