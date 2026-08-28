import {
  BANNERS,
  BANNER_GRID_ITEMS,
  BLOG_POSTS,
  FEATURED_CATEGORIES,
  GIFT_FOR_CARDS,
  PRODUCTS,
  SUB_CATEGORIES,
  TESTIMONIALS,
} from "@/data/data"

import { BannerGrid } from "@/components/home/sections/BannerGrid"
import { BlogSection } from "@/components/home/sections/BlogSection"
import { CategoryList } from "@/components/home/sections/CategoryList"
import { FeaturedCategories } from "@/components/home/sections/FeaturedCategories"
import { OccasionRelations } from "@/components/home/sections/OccasionRelations"
import { HeroSlider } from "@/components/home/sections/HeroSlider"
import { ProductSection } from "@/components/home/sections/ProductSection"
import { SeoContent } from "@/components/home/sections/SeoContent"
import { TestimonialSection } from "@/components/home/sections/TestimonialSection"

export default function HomePage() {
  return (
    <>
      <HeroSlider banners={BANNERS} />
      <FeaturedCategories cards={FEATURED_CATEGORIES} />
      <OccasionRelations cards={GIFT_FOR_CARDS} />
      <ProductSection products={PRODUCTS} />
      <CategoryList subCategories={SUB_CATEGORIES} />
      <BannerGrid banners={BANNER_GRID_ITEMS} />
      <TestimonialSection testimonials={TESTIMONIALS} />
      <BlogSection posts={BLOG_POSTS} />
      <SeoContent />
    </>
  )
}
