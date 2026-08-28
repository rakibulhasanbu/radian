"use client"

import { useState } from "react"
import { Minus, Phone, Plus } from "lucide-react"

import type { Product } from "@/data/data"
import { AddToCartButton } from "./add-to-cart-button"

const WHATSAPP = "8801519779378"

export function ProductPurchase({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-[#666]">Quantity</span>
        <div className="flex items-center gap-3 rounded-lg border border-[#ccc] px-2 py-1">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">
            <Minus className="size-4" />
          </button>
          <span className="w-6 text-center text-sm">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <AddToCartButton
          product={product}
          quantity={qty}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#470063] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#ce43ec]"
        />
        <a
          href={`https://api.whatsapp.com/send/?phone=${WHATSAPP}&text=${encodeURIComponent(
            `Hello Radian, I want to order: ${product.name}`,
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-[#34be82] px-5 py-2.5 text-sm font-medium text-[#34be82]"
        >
          Order on WhatsApp
        </a>
        <a
          href="tel:01519779378"
          className="flex items-center gap-2 rounded-lg border border-[#ccc] px-5 py-2.5 text-sm font-medium text-[#222831]"
        >
          <Phone className="size-4" /> Call for order
        </a>
      </div>
    </div>
  )
}
