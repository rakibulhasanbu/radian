import {
  BANNERS,
  BLOG_POSTS,
  CATEGORY_SHOWCASE,
  FEATURED_CATEGORIES,
  GIFT_FOR_CARDS,
  OCCASION_CARDS,
  PRODUCT_RAILS,
  TESTIMONIALS,
} from "@/data/data";

import { BlogSection } from "@/components/home/sections/BlogSection";
import { CategoryShowcase } from "@/components/home/sections/CategoryShowcase";
import { DeliveryPromo } from "@/components/home/sections/DeliveryPromo";
import { FeaturedCategories } from "@/components/home/sections/FeaturedCategories";
import { GiftForEveryone } from "@/components/home/sections/GiftForEveryone";
import { HeroSlider } from "@/components/home/sections/HeroSlider";
import { OccasionRelations } from "@/components/home/sections/OccasionRelations";
import { ProductSection } from "@/components/home/sections/ProductSection";
import { SeoContent } from "@/components/home/sections/SeoContent";
import { TestimonialSection } from "@/components/home/sections/TestimonialSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider banners={BANNERS} />
      {/* <HeroTrustBadges badges={HERO_TRUST_BADGES} /> */}
      <FeaturedCategories cards={FEATURED_CATEGORIES} />
      <OccasionRelations cards={OCCASION_CARDS} />
      <ProductSection rail={PRODUCT_RAILS[0]} />
      <CategoryShowcase items={CATEGORY_SHOWCASE} />
      <DeliveryPromo />
      <GiftForEveryone cards={GIFT_FOR_CARDS} />
      <TestimonialSection testimonials={TESTIMONIALS} />
      <BlogSection posts={BLOG_POSTS} />
      <SeoContent />
    </>
  );
}
