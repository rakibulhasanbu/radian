"use client"

import { Grid2x2, Home, Search, ShoppingCart, User } from "lucide-react"
import { usePathname } from "next/navigation"

type MobileBottomNavProps = {
  onCartOpen: () => void
  onSearchOpen: () => void
  onMenuOpen: () => void
  cartCount?: number
}

export function MobileBottomNav({
  onCartOpen,
  onSearchOpen,
  onMenuOpen,
  cartCount = 0,
}: MobileBottomNavProps) {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#cccccc] flex md:hidden h-16 safe-area-inset-bottom">
      {/* Home */}
      <a
        href="/"
        className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-xs transition-colors ${
          pathname === "/" ? "text-[#470063]" : "text-gray-500 hover:text-[#470063]"
        }`}
      >
        <Home className="size-5" />
        <span className="font-medium">Home</span>
      </a>

      {/* Menu */}
      <button
        onClick={onMenuOpen}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-xs text-gray-500 hover:text-[#470063] transition-colors"
      >
        <Grid2x2 className="size-5" />
        <span className="font-medium">Menu</span>
      </button>

      {/* Cart - elevated center button */}
      <div className="flex-1 flex flex-col items-center justify-start -mt-5">
        <button
          onClick={onCartOpen}
          className="relative flex flex-col items-center justify-center gap-0.5 w-14 h-14 rounded-full bg-[#470063] text-white shadow-lg hover:bg-[#ce43ec] transition-colors"
        >
          <ShoppingCart className="size-5" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-[#ce43ec] text-white text-[10px] flex items-center justify-center font-bold border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
        <span className="text-[10px] text-gray-500 mt-1 font-medium">Cart</span>
      </div>

      {/* Search */}
      <button
        onClick={onSearchOpen}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-xs text-gray-500 hover:text-[#470063] transition-colors"
      >
        <Search className="size-5" />
        <span className="font-medium">Search</span>
      </button>

      {/* Account */}
      <a
        href="/auth/sign-in"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-xs text-gray-500 hover:text-[#470063] transition-colors"
      >
        <User className="size-5" />
        <span className="font-medium">Account</span>
      </a>
    </nav>
  )
}
