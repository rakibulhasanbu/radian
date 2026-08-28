"use client"

import { ShoppingBag } from "lucide-react"

/**
 * Right-edge pinned cart tab ("N Items"), mirroring the live radianbd.com
 * storefront. Opens the cart drawer on click.
 */
export function CartTab({ count, onOpen }: { count: number; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open cart, ${count} items`}
      className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1 rounded-l-xl bg-[#470063] px-2.5 py-3 text-white shadow-lg hover:bg-[#5c1a7d] transition-colors"
    >
      <ShoppingBag className="size-5" />
      <span className="text-[11px] font-semibold leading-tight">{count} Items</span>
    </button>
  )
}
