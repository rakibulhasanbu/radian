"use client"

import { useAppDispatch, useAppSelector } from "@/redux/hook"
import { selectCartCount } from "@/redux/slices/cart-slice"
import {
  closeCart,
  closeMobileMenu,
  closeSearch,
  openCart,
  openMobileMenu,
  openSearch,
} from "@/redux/slices/ui-slice"

import { ScrollToTop } from "../ui/ScrollToTop"
import { FloatingButtons } from "../ui/FloatingButtons"
import { CartTab } from "../ui/CartTab"
import { CartSidebar } from "./CartSidebar"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { MobileBottomNav } from "./MobileBottomNav"
import { MobileMenu } from "./MobileMenu"
import { SearchModal } from "./SearchModal"

/**
 * Client shell that renders the storefront chrome around every `(shop)` page.
 * Overlay open/close state comes from the `ui` redux slice so any page can
 * trigger the cart drawer, search modal, or mobile menu.
 */
export function ShopShell({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch()
  const { cartOpen, searchOpen, mobileMenuOpen } = useAppSelector((s) => s.ui)
  const cartCount = useAppSelector((s) => selectCartCount(s.cart.items))

  return (
    <div id="top" className="min-h-screen bg-white">
      <Header
        cartCount={cartCount}
        onCartOpen={() => dispatch(openCart())}
        onMobileMenuOpen={() => dispatch(openMobileMenu())}
        onSearchOpen={() => dispatch(openSearch())}
      />

      <SearchModal isOpen={searchOpen} onClose={() => dispatch(closeSearch())} />
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => dispatch(closeMobileMenu())} />
      <CartSidebar isOpen={cartOpen} onClose={() => dispatch(closeCart())} />

      <main className="pb-16 md:pb-0">{children}</main>

      <Footer />

      <MobileBottomNav
        cartCount={cartCount}
        onCartOpen={() => dispatch(openCart())}
        onSearchOpen={() => dispatch(openSearch())}
        onMenuOpen={() => dispatch(openMobileMenu())}
      />

      <CartTab count={cartCount} onOpen={() => dispatch(openCart())} />
      <FloatingButtons />
      <ScrollToTop />
    </div>
  )
}
