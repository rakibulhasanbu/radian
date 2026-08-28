"use client"

import Image from "next/image"
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { NAV_SECTIONS } from "@/data/data"

type HeaderProps = {
  onCartOpen: () => void
  onMobileMenuOpen: () => void
  onSearchOpen: () => void
  cartCount?: number
}

export function Header({ onCartOpen, onMobileMenuOpen, onSearchOpen, cartCount = 0 }: HeaderProps) {
  const [searchValue, setSearchValue] = useState("")
  const [openMenu, setOpenMenu] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const scrolledRef = useRef(false)

  useEffect(() => {
    // Hysteresis: enter the condensed state well past the header's own height
    // and only exit near the top. A single threshold flickers infinitely — the
    // header shrinks, the page shifts up under the sticky bar, scrollY drops
    // back below the line, and it toggles again.
    const ENTER = 220
    const EXIT = 60
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      const next = scrolledRef.current ? y > EXIT : y > ENTER
      if (next !== scrolledRef.current) {
        scrolledRef.current = next
        setScrolled(next)
      }
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /** Desktop primary nav + mega-menu dropdown, shared by both header states. */
  const primaryNav = (
    <div
      className="hidden lg:block"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center justify-center gap-x-5 xl:gap-x-7 h-12 whitespace-nowrap">
          {NAV_SECTIONS.map((section, i) => {
            const hasMenu = section.groups.length > 0
            const href = section.slug ? `/category/${section.slug}` : "/"
            return (
              <div
                key={section.title}
                className="h-full flex items-center"
                onMouseEnter={() => setOpenMenu(hasMenu ? i : null)}
              >
                <a
                  href={href}
                  className={`flex items-center gap-1 text-sm font-medium h-full border-b-2 transition-colors ${
                    openMenu === i
                      ? "text-[#470063] border-[#470063]"
                      : "text-[#252a34] border-transparent hover:text-[#470063]"
                  }`}
                >
                  {section.title}
                  {hasMenu && <ChevronDown className="size-3.5" />}
                </a>
              </div>
            )
          })}
        </nav>
      </div>

      {openMenu !== null && NAV_SECTIONS[openMenu].groups.length > 0 && (
        <div className="absolute left-0 right-0 top-full bg-white border-t border-gray-100 shadow-xl z-50">
          <div className="max-w-7xl mx-auto px-4 py-7">
            <div
              className="grid gap-8"
              style={{
                gridTemplateColumns: `repeat(${NAV_SECTIONS[openMenu].groups.length}, minmax(0, 1fr))`,
              }}
            >
              {NAV_SECTIONS[openMenu].groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-[#222831] mb-3">
                    {group.title}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <a
                          href={`/category/${item.slug}`}
                          className="text-sm text-gray-500 hover:text-[#470063] transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )

  /** Icon-only cluster used by the condensed (scrolled) header. */
  const compactIcons = (
    <div className="flex items-center gap-1 shrink-0">
      <button
        onClick={onSearchOpen}
        className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
        aria-label="Search"
      >
        <Search className="size-5 text-[#470063]" />
      </button>
      <a
        href="/auth/sign-in"
        className="hidden sm:flex p-2 rounded-lg hover:bg-gray-50 transition-colors"
        aria-label="Sign in"
      >
        <User className="size-5 text-[#470063]" />
      </a>
      <a
        href="/wishlist"
        className="hidden sm:flex p-2 rounded-lg hover:bg-gray-50 transition-colors"
        aria-label="Wishlist"
      >
        <Heart className="size-5 text-[#470063]" />
      </a>
      <button
        onClick={onCartOpen}
        className="relative p-2 rounded-lg hover:bg-gray-50 transition-colors"
        aria-label="Cart"
      >
        <ShoppingCart className="size-5 text-[#470063]" />
        {cartCount > 0 && (
          <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-[#ce43ec] text-white text-[10px] flex items-center justify-center font-bold">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  )

  const actionIcons = (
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

      <button
        onClick={onMobileMenuOpen}
        className="hidden md:flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        aria-label="More"
      >
        <Menu className="size-5 text-[#470063]" />
        <span className="hidden lg:block text-[10px] text-[#252a34] font-medium">More</span>
      </button>

      {/* Mobile search button */}
      <button
        onClick={onSearchOpen}
        className="md:hidden flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        aria-label="Search"
      >
        <Search className="size-5 text-[#470063]" />
      </button>
    </div>
  )

  const logo = (
    <a href="/" className="flex items-center">
      <Image
        src="/images/company/logo.webp"
        alt="Radian"
        width={130}
        height={40}
        className="h-8 w-auto max-w-[130px] object-contain sm:h-10 sm:max-w-none"
        priority
      />
    </a>
  )

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {scrolled ? (
        /* Condensed single-row header (desktop); mobile keeps the compact bar */
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14 gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={onMobileMenuOpen}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5 text-[#222831]" />
              </button>
              {logo}
            </div>

            <div className="hidden lg:flex flex-1 justify-center">{primaryNav}</div>

            {compactIcons}
          </div>
        </div>
      ) : (
        <>
          {/* Row 1 — logo / search / account actions */}
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16 gap-4">
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={onMobileMenuOpen}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5 text-[#222831]" />
                </button>
                {logo}
              </div>

              {/* Center: Search (desktop only) */}
              <div className="hidden md:flex flex-1 max-w-xl">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search in..."
                    className="w-full h-10 pl-4 pr-12 rounded-full border border-[#cccccc] bg-gray-50 text-sm text-[#222831] placeholder:text-gray-400 focus:outline-none focus:border-[#470063] focus:bg-white transition-colors"
                  />
                  <button
                    aria-label="Search"
                    className="absolute right-1 top-1 h-8 w-8 flex items-center justify-center rounded-full bg-[#470063] text-white hover:bg-[#ce43ec] transition-colors"
                  >
                    <Search className="size-4" />
                  </button>
                </div>
              </div>

              {actionIcons}
            </div>
          </div>

          {/* Row 2 — primary navigation with mega menu (desktop only) */}
          <div className="hidden lg:block border-t border-gray-100">{primaryNav}</div>
        </>
      )}
    </header>
  )
}
