"use client"

import Image from "next/image"
import { X, ShoppingCart } from "lucide-react"

type CartSidebarProps = {
  isOpen: boolean
  onClose: () => void
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[60] bg-black/40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 h-full w-80 z-[70] bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#cccccc]">
          <div className="flex items-center gap-2">
            <ShoppingCart className="size-5 text-[#470063]" />
            <h2 className="font-semibold text-[#222831]">Shopping Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="size-5 text-[#222831]" />
          </button>
        </div>

        {/* Empty cart */}
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <div className="relative w-40 h-40">
            <Image
              src="https://radianbd.com/assets/img/empty_cart.png"
              alt="Empty cart"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-[#252a34] font-medium text-center">Your cart is empty</p>
          <p className="text-sm text-gray-400 text-center">
            Add items to your cart to continue shopping
          </p>
          <button
            onClick={onClose}
            className="mt-2 px-6 py-2.5 rounded-full bg-[#470063] text-white text-sm font-medium hover:bg-[#ce43ec] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  )
}
