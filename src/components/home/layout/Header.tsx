"use client"

import Image from "next/image"
import { Heart, MapPin, Menu, Search, ShoppingCart, User } from "lucide-react"
import { useState } from "react"

type HeaderProps = {
  onCartOpen: () => void
  onMobileMenuOpen: () => void
  onSearchOpen: () => void
  cartCount?: number
}

export function Header({ onCartOpen, onMobileMenuOpen, onSearchOpen, cartCount = 0 }: HeaderProps) {
  const [searchValue, setSearchValue] = useState("")

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onMobileMenuOpen}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="size-5 text-[#222831]" />
            </button>
            <a href="/" className="flex items-center">
              <Image
                src="https://app-area.radianbd.com/company_logo/gMVbz1752065174.webp"
                alt="Radian"
                width={130}
                height={40}
                className="h-10 w-auto object-contain"
                priority
              />
            </a>
          </div>

          {/* Center: Search (desktop only) */}
          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search flowers, gifts, and more..."
                className="w-full h-10 pl-4 pr-12 rounded-full border border-[#cccccc] bg-gray-50 text-sm text-[#222831] placeholder:text-gray-400 focus:outline-none focus:border-[#470063] focus:bg-white transition-colors"
              />
              <button className="absolute right-1 top-1 h-8 w-8 flex items-center justify-center rounded-full bg-[#470063] text-white hover:bg-[#ce43ec] transition-colors">
                <Search className="size-4" />
              </button>
            </div>
          </div>

          {/* Right: Action icons */}
          <div className="flex items-center gap-1">
            <a
              href="/track/order"
              className="hidden md:flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <MapPin className="size-5 text-[#470063]" />
              <span className="text-[10px] text-[#252a34] font-medium">Track Order</span>
            </a>

            <a
              href="/auth/sign-in"
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <User className="size-5 text-[#470063]" />
              <span className="hidden lg:block text-[10px] text-[#252a34] font-medium">Sign In</span>
            </a>

            <a
              href="/wishlist"
              className="hidden sm:flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Heart className="size-5 text-[#470063]" />
              <span className="hidden lg:block text-[10px] text-[#252a34] font-medium">Wishlist</span>
            </a>

            <button
              onClick={onCartOpen}
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors relative"
            >
              <div className="relative">
                <ShoppingCart className="size-5 text-[#470063]" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-[#ce43ec] text-white text-[10px] flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden lg:block text-[10px] text-[#252a34] font-medium">Cart</span>
            </button>

            {/* Mobile search button */}
            <button
              onClick={onSearchOpen}
              className="md:hidden flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Search className="size-5 text-[#470063]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
