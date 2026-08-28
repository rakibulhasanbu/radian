import {
  BANNERS,
  BANNER_GRID_ITEMS,
  BLOG_POSTS,
  GIFT_FOR_CARDS,
  OCCASION_CARDS,
  PRODUCTS,
  SUB_CATEGORIES,
  TESTIMONIALS,
} from "@/data/data"

import { BannerGrid } from "@/components/home/sections/BannerGrid"
import { BlogSection } from "@/components/home/sections/BlogSection"
import { CategoryList } from "@/components/home/sections/CategoryList"
import { CategoryRound } from "@/components/home/sections/CategoryRound"
import { CategoryStyle1 } from "@/components/home/sections/CategoryStyle1"
import { HeroSlider } from "@/components/home/sections/HeroSlider"
import { ProductSection } from "@/components/home/sections/ProductSection"
import { SeoContent } from "@/components/home/sections/SeoContent"
import { TestimonialSection } from "@/components/home/sections/TestimonialSection"

export default function HomePage() {
  return (
    <>
      <HeroSlider banners={BANNERS} />
      <CategoryStyle1 cards={OCCASION_CARDS} />
      <CategoryRound cards={GIFT_FOR_CARDS} />
      <ProductSection products={PRODUCTS} />
      <CategoryList subCategories={SUB_CATEGORIES} />
      <BannerGrid banners={BANNER_GRID_ITEMS} />
      <TestimonialSection testimonials={TESTIMONIALS} />
      <BlogSection posts={BLOG_POSTS} />
      <SeoContent />
    </>
  )
}
