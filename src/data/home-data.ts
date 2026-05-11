export type Banner = {
  id: number
  src: string
  alt: string
  href: string
}

export type Category = {
  id: number
  name: string
  image: string
  slug: string
}

export type RoundCategory = {
  id: number
  name: string
  image: string
  slug: string
}

export type Product = {
  id: number
  name: string
  image: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  slug: string
}

export type Testimonial = {
  id: number
  text: string
  author: string
  role: string
  rating: number
}

export type BlogPost = {
  id: number
  title: string
  excerpt: string
  image: string
  date: string
  slug: string
}

export type BannerGridItem = {
  id: number
  src: string
  alt: string
  href: string
}

export type SubCategory = {
  id: number
  name: string
  slug: string
}

export const BANNERS: Banner[] = [
  {
    id: 1,
    src: "https://app-area.radianbd.com/banner/78tOD1777197865.png",
    alt: "Mothers Day",
    href: "/category/mothers-day",
  },
  {
    id: 2,
    src: "https://app-area.radianbd.com/banner/AHkzF1777277915.png",
    alt: "Radian Mothers Day",
    href: "/category/mothers-day",
  },
  {
    id: 3,
    src: "https://app-area.radianbd.com/banner/DnwqM1777197964.png",
    alt: "Mothers Day Gift",
    href: "/category/mothers-day",
  },
]

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Mother's Day",
    image: "https://app-area.radianbd.com/category_images/uXrxI1777092968.png",
    slug: "mothers-day",
  },
  {
    id: 2,
    name: "Valentine's Day",
    image: "https://app-area.radianbd.com/category_images/gxYhb1753351799.png",
    slug: "valentines-day",
  },
  {
    id: 3,
    name: "Flowers",
    image: "https://app-area.radianbd.com/category_images/uXrxI1777092968.png",
    slug: "flowers",
  },
  {
    id: 4,
    name: "Chocolate",
    image: "https://app-area.radianbd.com/category_images/gxYhb1753351799.png",
    slug: "chocolate",
  },
  {
    id: 5,
    name: "Balloons",
    image: "https://app-area.radianbd.com/category_images/uXrxI1777092968.png",
    slug: "balloons",
  },
  {
    id: 6,
    name: "Combos",
    image: "https://app-area.radianbd.com/category_images/gxYhb1753351799.png",
    slug: "combos",
  },
  {
    id: 7,
    name: "Gifts",
    image: "https://app-area.radianbd.com/category_images/uXrxI1777092968.png",
    slug: "gifts",
  },
  {
    id: 8,
    name: "Moments",
    image: "https://app-area.radianbd.com/category_images/gxYhb1753351799.png",
    slug: "moments-memories",
  },
]

export const ROUND_CATEGORIES: RoundCategory[] = [
  {
    id: 1,
    name: "Birthday",
    image: "https://app-area.radianbd.com/category_images/uXrxI1777092968.png",
    slug: "birthday",
  },
  {
    id: 2,
    name: "Anniversary",
    image: "https://app-area.radianbd.com/category_images/gxYhb1753351799.png",
    slug: "anniversary",
  },
  {
    id: 3,
    name: "For Him",
    image: "https://app-area.radianbd.com/category_images/uXrxI1777092968.png",
    slug: "for-him",
  },
  {
    id: 4,
    name: "For Her",
    image: "https://app-area.radianbd.com/category_images/gxYhb1753351799.png",
    slug: "for-her",
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Luxury 100 Red Rose Personalized Mom Stand Bouquet",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 10500,
    rating: 5,
    reviewCount: 12,
    slug: "luxury-100-red-rose-personalized-mom-stand-bouquet",
  },
  {
    id: 2,
    name: "Beautiful Mixed Flower Arrangement in Gift Box",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 3500,
    originalPrice: 4200,
    rating: 4,
    reviewCount: 8,
    slug: "beautiful-mixed-flower-arrangement",
  },
  {
    id: 3,
    name: "Premium Rose Bouquet with Chocolate Box",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 2800,
    rating: 5,
    reviewCount: 25,
    slug: "premium-rose-bouquet-chocolate-box",
  },
  {
    id: 4,
    name: "Elegant White Lily Bridal Bouquet",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 5500,
    originalPrice: 6500,
    rating: 4,
    reviewCount: 6,
    slug: "elegant-white-lily-bridal-bouquet",
  },
  {
    id: 5,
    name: "Colorful Balloon Bouquet with Teddy Bear",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 1800,
    rating: 4,
    reviewCount: 18,
    slug: "colorful-balloon-bouquet-teddy-bear",
  },
  {
    id: 6,
    name: "Anniversary Special Combo — Flowers & Cake",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 4200,
    rating: 5,
    reviewCount: 31,
    slug: "anniversary-special-combo",
  },
  {
    id: 7,
    name: "Luxury Chocolate Gift Hamper",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 3200,
    originalPrice: 3800,
    rating: 4,
    reviewCount: 14,
    slug: "luxury-chocolate-gift-hamper",
  },
  {
    id: 8,
    name: "Birthday Surprise Box with Roses & Chocolates",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 2500,
    rating: 5,
    reviewCount: 22,
    slug: "birthday-surprise-box",
  },
  {
    id: 9,
    name: "50 Red Roses Hand Bouquet",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 6500,
    rating: 5,
    reviewCount: 9,
    slug: "50-red-roses-hand-bouquet",
  },
  {
    id: 10,
    name: "Pink & White Flower Basket Arrangement",
    image: "https://app-area.radianbd.com/productImages/ysbuP1776579396.png",
    price: 2200,
    rating: 4,
    reviewCount: 17,
    slug: "pink-white-flower-basket",
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Absolutely stunning flowers! The bouquet arrived fresh and exactly as pictured. My wife was over the moon. Will definitely order again for our anniversary.",
    author: "Rakib Ahmed",
    role: "Regular Customer",
    rating: 5,
  },
  {
    id: 2,
    text: "Fast delivery, beautiful packaging, and the flowers were incredibly fresh. Radian never disappoints. Highly recommended for anyone in Dhaka!",
    author: "Nadia Islam",
    role: "Verified Buyer",
    rating: 5,
  },
  {
    id: 3,
    text: "I ordered a birthday surprise combo for my mom and she loved every bit of it. The presentation was gorgeous and the chocolate was delicious.",
    author: "Farhan Hossain",
    role: "Happy Customer",
    rating: 5,
  },
  {
    id: 4,
    text: "The most beautiful flower arrangements I've ever seen. The quality is premium and the delivery was on time. Truly a 5-star experience.",
    author: "Sadia Rahman",
    role: "Frequent Buyer",
    rating: 5,
  },
  {
    id: 5,
    text: "Ordered the rose & chocolate combo for Valentine's Day. My girlfriend was speechless! The packaging is luxurious and the flowers stayed fresh for days.",
    author: "Mehedi Hassan",
    role: "Verified Customer",
    rating: 5,
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Top 10 Flowers That Express Your Love Perfectly",
    excerpt:
      "Discover the meaning behind popular flowers and learn which blooms are perfect for expressing your deepest emotions on any occasion.",
    image: "https://app-area.radianbd.com/banner/78tOD1777197865.png",
    date: "May 5, 2025",
    slug: "top-10-flowers-express-love",
  },
  {
    id: 2,
    title: "How to Keep Your Fresh Flowers Beautiful Longer",
    excerpt:
      "Simple tips and tricks to extend the life of your fresh flower arrangements and keep them looking vibrant and beautiful for days.",
    image: "https://app-area.radianbd.com/banner/AHkzF1777277915.png",
    date: "April 28, 2025",
    slug: "keep-fresh-flowers-beautiful-longer",
  },
  {
    id: 3,
    title: "Perfect Gift Ideas for Mother's Day in Bangladesh",
    excerpt:
      "Celebrate the most important woman in your life with our curated selection of Mother's Day gifts, from fresh bouquets to luxury hampers.",
    image: "https://app-area.radianbd.com/banner/DnwqM1777197964.png",
    date: "April 20, 2025",
    slug: "perfect-gifts-mothers-day-bangladesh",
  },
]

export const BANNER_GRID_ITEMS: BannerGridItem[] = [
  {
    id: 1,
    src: "https://app-area.radianbd.com/banner/78tOD1777197865.png",
    alt: "Mother's Day Special",
    href: "/category/mothers-day",
  },
  {
    id: 2,
    src: "https://app-area.radianbd.com/banner/AHkzF1777277915.png",
    alt: "Premium Roses Collection",
    href: "/category/flowers",
  },
]

export const SUB_CATEGORIES: SubCategory[] = [
  { id: 1, name: "Best Selling Flowers", slug: "best-selling-flowers" },
  { id: 2, name: "Bridal Bouquets", slug: "bridal-bouquets" },
  { id: 3, name: "Hand Bouquets", slug: "hand-bouquets" },
  { id: 4, name: "Luxury Flower Boxes", slug: "luxury-flower-boxes" },
  { id: 5, name: "Basket Arrangements", slug: "basket-arrangements" },
  { id: 6, name: "Same Day Delivery", slug: "same-day-delivery" },
  { id: 7, name: "Corporate Flowers", slug: "corporate-flowers" },
  { id: 8, name: "Artificial Flowers", slug: "artificial-flowers" },
  { id: 9, name: "Birthday Flowers", slug: "birthday-flowers" },
  { id: 10, name: "Anniversary Flowers", slug: "anniversary-flowers" },
  { id: 11, name: "Get Well Soon", slug: "get-well-soon" },
  { id: 12, name: "Sympathy Flowers", slug: "sympathy-flowers" },
]
