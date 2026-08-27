import type { NavSection } from "./types"

/**
 * Header mega-menu. Seeded from the live nav; the scraper (ticket 11) expands
 * each group to the full ~40 links per section.
 */
export const NAV_SECTIONS: NavSection[] = [
  { title: "Home", slug: "", groups: [] },
  {
    title: "Flowers",
    slug: "flowers",
    groups: [
      {
        title: "Featured Selections",
        items: [
          { label: "All Flowers", slug: "all-flowers" },
          { label: "Best Selling", slug: "flowers-best-selling" },
          { label: "Bridal Bouquets", slug: "Bridal-Bouquets" },
          { label: "Hand Bouquets", slug: "Hand-Bouquets" },
          { label: "Boxed Flowers", slug: "boxed-flowers" },
        ],
      },
      {
        title: "Bloom Varieties",
        items: [
          { label: "Roses", slug: "Roses" },
          { label: "Lilies", slug: "Lilies" },
          { label: "Gerberas", slug: "Gerberas" },
          { label: "Carnations", slug: "Carnations" },
        ],
      },
      {
        title: "Bloom by Color",
        items: [
          { label: "Red Flowers", slug: "Red-Flowers" },
          { label: "Blue Flowers", slug: "Blue-Flowers" },
        ],
      },
      {
        title: "Special Moments",
        items: [
          { label: "Birthday", slug: "birthday" },
          { label: "Anniversary", slug: "Anniversary" },
          { label: "Get Well Soon", slug: "Get-Well-Soon" },
        ],
      },
    ],
  },
  {
    title: "Chocolates",
    slug: "chocolate",
    groups: [
      {
        title: "Featured Selections",
        items: [
          { label: "All Chocolates", slug: "All-Chocolates" },
          { label: "Chocolate Bouquets", slug: "Chocolate-Bouquets" },
          { label: "Chocolate Hampers", slug: "Chocolate-Hampers" },
          { label: "Chocolate Gift Boxes", slug: "Chocolate-Gift-Boxes" },
        ],
      },
      {
        title: "By Brand",
        items: [
          { label: "Ferrero Rocher", slug: "Ferrero-Rocher" },
          { label: "Cadbury Dairy Milk", slug: "Cadbury-Dairy-Milk" },
          { label: "Dark Chocolates", slug: "Dark-Chocolates" },
        ],
      },
    ],
  },
  {
    title: "Balloons",
    slug: "balloons",
    groups: [
      {
        title: "Featured Selections",
        items: [
          { label: "All Balloon Bouquets", slug: "all-balloon-bouquets" },
          { label: "Balloon Decoration", slug: "Balloon-Decoration" },
          { label: "Balloon Surprise Boxes", slug: "Balloon-Surprise-Boxes" },
          { label: "Heart Shaped Balloons", slug: "Heart-Shaped-Balloons" },
        ],
      },
    ],
  },
  {
    title: "Combos",
    slug: "combos",
    groups: [
      {
        title: "Popular Combos",
        items: [
          { label: "All Combos", slug: "All-Combos" },
          { label: "Balloons & Flowers", slug: "Balloons-Flowers" },
          { label: "Balloons & Chocolates", slug: "Balloons-Chocolates" },
          { label: "Flowers & Chocolates", slug: "Flowers-Chocolates" },
        ],
      },
    ],
  },
  {
    title: "Gift For",
    groups: [
      {
        title: "By Recipient",
        items: [
          { label: "For Her", slug: "For-Her" },
          { label: "For Him", slug: "For-Him" },
          { label: "Mother", slug: "Father" },
          { label: "Best Friend", slug: "Best-Friend" },
          { label: "Boss", slug: "Boss" },
          { label: "Brother", slug: "Brother" },
        ],
      },
    ],
  },
  {
    title: "Moments & Memories",
    slug: "moments-memories",
    groups: [
      {
        title: "Occasions",
        items: [
          { label: "Anniversary", slug: "Anniversary" },
          { label: "Congratulations", slug: "Congratulations" },
          { label: "Farewell", slug: "Farewell" },
          { label: "Get Well Soon", slug: "Get-Well-Soon" },
        ],
      },
    ],
  },
]
