"use client"

import { ShoppingCart } from "lucide-react"

import type { Product } from "@/data/data"
import { useAppDispatch } from "@/redux/hook"
import { addItem } from "@/redux/slices/cart-slice"
import { openCart } from "@/redux/slices/ui-slice"

type Props = {
  product: Pick<Product, "slug" | "name" | "image" | "price">
  quantity?: number
  className?: string
  label?: string
}

/** Adds a product to the persisted cart slice and opens the cart drawer. */
export function AddToCartButton({
  product,
  quantity = 1,
  className,
  label = "Add to Cart",
}: Props) {
  const dispatch = useAppDispatch()

  return (
    <button
      type="button"
      onClick={() => {
        dispatch(
          addItem({
            slug: product.slug,
            name: product.name,
            image: product.image,
            price: product.price,
            quantity,
          }),
        )
        dispatch(openCart())
      }}
      className={
        className ??
        "mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#470063] py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#ce43ec]"
      }
    >
      <ShoppingCart className="size-4" />
      {label}
    </button>
  )
}
