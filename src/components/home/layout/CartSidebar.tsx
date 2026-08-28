"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react"

import { useAppDispatch, useAppSelector } from "@/redux/hook"
import {
  removeItem,
  selectCartSubtotal,
  updateQuantity,
} from "@/redux/slices/cart-slice"

type CartSidebarProps = {
  isOpen: boolean
  onClose: () => void
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const dispatch = useAppDispatch()
  const items = useAppSelector((s) => s.cart.items)
  const subtotal = selectCartSubtotal(items)

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-black/40" onClick={onClose} />

      <div className="fixed right-0 top-0 z-[70] flex h-full w-[360px] max-w-[90vw] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#cccccc] p-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="size-5 text-[#470063]" />
            <h2 className="font-semibold text-[#222831]">
              Shopping Cart ({items.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 transition-colors hover:bg-gray-100"
          >
            <X className="size-5 text-[#222831]" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingCart className="size-12 text-gray-300" />
            <p className="font-medium text-[#252a34]">Your cart is empty</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-[#470063] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#ce43ec]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {items.map((item) => (
                <div key={item.slug} className="flex gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={onClose}
                      className="line-clamp-2 text-sm font-medium text-[#222831] hover:text-[#d4145a]"
                    >
                      {item.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ slug: item.slug, quantity: item.quantity - 1 }))
                        }
                        className="rounded border border-[#ccc] p-1"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ slug: item.slug, quantity: item.quantity + 1 }))
                        }
                        className="rounded border border-[#ccc] p-1"
                      >
                        <Plus className="size-3" />
                      </button>
                      <span className="ml-auto text-sm font-semibold text-[#470063]">
                        ৳{(item.price * item.quantity).toLocaleString()}
                      </span>
                      <button onClick={() => dispatch(removeItem(item.slug))} className="p-1 text-gray-400 hover:text-[#d4145a]">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-[#cccccc] p-4">
              <div className="flex justify-between text-sm font-semibold text-[#222831]">
                <span>Subtotal</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>
              <Link
                href="/checkout"
                onClick={onClose}
                className="block rounded-full bg-[#470063] py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#ce43ec]"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  )
}
