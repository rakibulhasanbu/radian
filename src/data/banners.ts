import type { Banner, BannerGridItem, RoundCategory } from "./types"

const b = (n: 1 | 2 | 3) =>
  ({
    1: "https://app-area.radianbd.com/banner/78tOD1777197865.png",
    2: "https://app-area.radianbd.com/banner/AHkzF1777277915.png",
    3: "https://app-area.radianbd.com/banner/DnwqM1777197964.png",
  })[n]

/** Homepage hero slider. */
export const BANNERS: Banner[] = [
  { id: 1, src: b(1), alt: "Mother's Day", href: "/category/mothers-day" },
  { id: 2, src: b(2), alt: "Radian Mother's Day", href: "/category/mothers-day" },
  { id: 3, src: b(3), alt: "Mother's Day Gift", href: "/category/mothers-day" },
]

/** Secondary banner grid below the best-selling rail. */
export const BANNER_GRID_ITEMS: BannerGridItem[] = [
  { id: 1, src: b(1), alt: "Birthday", href: "/category/birthday" },
  { id: 2, src: b(2), alt: "Anniversary", href: "/category/Anniversary" },
]

/** Round "shop by occasion" category row. */
export const ROUND_CATEGORIES: RoundCategory[] = [
  { id: 1, name: "Birthday", image: b(1), slug: "birthday" },
  { id: 2, name: "Anniversary", image: b(2), slug: "Anniversary" },
  { id: 3, name: "For Him", image: b(3), slug: "For-Him" },
  { id: 4, name: "For Her", image: b(1), slug: "For-Her" },
]
