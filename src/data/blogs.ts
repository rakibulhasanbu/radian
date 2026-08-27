import type { BlogPost } from "./types"

const bImg = "https://app-area.radianbd.com/banner/78tOD1777197865.png"

/** All 6 live posts; `content` (TipTap JSON) filled by the scraper, ticket 11. */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Top 7 Tips to Keep Your Fresh Flowers Last Longer at Home",
    slug: "top-7-tips-to-keep-your-fresh-flowers-last-longer-at-home",
    excerpt:
      "Always use clean water in your vase and trim stems at an angle. Simple habits that keep a bouquet vibrant for over a week.",
    image: bImg,
    date: "23 Jul, 2025",
    content: null,
    keywords: ["flower care", "fresh flowers", "vase life"],
  },
  {
    id: 2,
    title: "Why Same-Day Flower Delivery Makes Your Gifts Extra Special",
    slug: "why-sameday-flower-delivery-makes-your-gifts-extra-special",
    excerpt:
      "A last-minute gift no longer means a lesser gift. Here is how same-day delivery in Dhaka keeps every occasion covered.",
    image: bImg,
    date: "15 Jul, 2025",
    content: null,
    keywords: ["same day delivery", "gifts", "Dhaka"],
  },
  {
    id: 3,
    title: "5 Unique Gift Combo Ideas for Every Occasion: Flowers, Chocolates and More",
    slug: "5-unique-gift-combo-ideas-for-every-occasion-flowers-chocolates-and-more",
    excerpt:
      "Pairing blooms with chocolate, balloons or a teddy turns a simple bouquet into a full celebration. Five combos to try.",
    image: bImg,
    date: "8 Jul, 2025",
    content: null,
    keywords: ["gift combo", "chocolates", "flowers"],
  },
  {
    id: 4,
    title:
      "Top 10 Popular Flowers and Their Meanings: Choose the Perfect Bouquet for Every Occasion",
    slug: "top-10-popular-flowers-and-their-meanings-choose-the-perfect-bouquet-for-every-occasion",
    excerpt:
      "Roses for love, lilies for devotion, sunflowers for joy. A quick guide to saying the right thing with the right bloom.",
    image: bImg,
    date: "1 Jul, 2025",
    content: null,
    keywords: ["flower meanings", "bouquet", "occasions"],
  },
  {
    id: 5,
    title: "How to Choose the Right Gift for Your Loved Ones",
    slug: "how-to-choose-the-right-gift-for-your-loved-ones",
    excerpt:
      "Start with the person, not the product. A short framework for picking a gift that actually lands.",
    image: bImg,
    date: "24 Jun, 2025",
    content: null,
    keywords: ["gift ideas", "loved ones"],
  },
  {
    id: 6,
    title: "How to Surprise Your Partner with Flowers: Tips for a Memorable Gift",
    slug: "how-to-surprise-your-partner-with-flowers-tips-for-a-memorable-gift1753260487",
    excerpt:
      "Timing, delivery and a handwritten note matter as much as the bouquet itself. Make the surprise unforgettable.",
    image: bImg,
    date: "17 Jun, 2025",
    content: null,
    keywords: ["surprise", "partner", "flowers"],
  },
]

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug)
