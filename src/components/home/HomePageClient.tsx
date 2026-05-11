"use client"

import { useState } from "react"
import { Header } from "./layout/Header"
import { Footer } from "./layout/Footer"
import { MobileMenu } from "./layout/MobileMenu"
import { CartSidebar } from "./layout/CartSidebar"
import { SearchModal } from "./layout/SearchModal"
import { MobileBottomNav } from "./layout/MobileBottomNav"
import { HeroSlider } from "./sections/HeroSlider"
import { CategoryStyle1 } from "./sections/CategoryStyle1"
import { CategoryRound } from "./sections/CategoryRound"
import { ProductSection } from "./sections/ProductSection"
import { CategoryList } from "./sections/CategoryList"
import { BannerGrid } from "./sections/BannerGrid"
import { TestimonialSection } from "./sections/TestimonialSection"
import { BlogSection } from "./sections/BlogSection"
import { SeoContent } from "./sections/SeoContent"
import { FloatingButtons } from "./ui/FloatingButtons"
import { ScrollToTop } from "./ui/ScrollToTop"
import {
  BANNERS,
  BANNER_GRID_ITEMS,
  BLOG_POSTS,
  CATEGORIES,
  PRODUCTS,
  ROUND_CATEGORIES,
  SUB_CATEGORIES,
  TESTIMONIALS,
} from "@/data/home-data"

export function HomePageClient() {
  const [isCartOpen, setCartOpen] = useState(false)
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)

  return (
    <div id="top" className="min-h-screen bg-white">
      <Header
        onCartOpen={() => setCartOpen(true)}
        onMobileMenuOpen={() => setMobileMenuOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
      />

      <SearchModal isOpen={isSearchOpen} onClose={() => setSearchOpen(false)} />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <CartSidebar isOpen={isCartOpen} onClose={() => setCartOpen(false)} />

      <main className="pb-16 md:pb-0">
        <HeroSlider banners={BANNERS} />
        <CategoryStyle1 categories={CATEGORIES} />
        <CategoryRound categories={ROUND_CATEGORIES} />
        <ProductSection products={PRODUCTS} />
        <CategoryList subCategories={SUB_CATEGORIES} />
        <BannerGrid banners={BANNER_GRID_ITEMS} />
        <TestimonialSection testimonials={TESTIMONIALS} />
        <BlogSection posts={BLOG_POSTS} />
        <SeoContent />
      </main>

      <Footer />

      <MobileBottomNav
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
        onMenuOpen={() => setMobileMenuOpen(true)}
      />

      <FloatingButtons />
      <ScrollToTop />
    </div>
  )
}
