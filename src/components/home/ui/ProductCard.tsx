import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import type { Product } from "@/data/data"

import { AddToCartButton } from "@/components/shop/add-to-cart-button"

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl border border-[#cccccc] overflow-hidden hover:shadow-md transition-shadow duration-300 bg-white">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square w-full bg-gray-50 overflow-hidden group"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
        {product.dhakaCityOnly && (
          <span className="absolute left-2 top-2 rounded bg-[#d4145a] px-1.5 py-0.5 text-[10px] font-medium text-white">
            Dhaka City Only
          </span>
        )}
      </Link>
      <div className="p-3">
        <Link
          href={`/product/${product.slug}`}
          className="block text-sm font-medium text-[#222831] leading-tight line-clamp-2 h-[40px] hover:text-[#d4145a]"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-bold text-[#470063] text-base">
            ৳{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              ৳{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`size-3 ${
                i < product.rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300 fill-gray-300"
              }`}
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviewCount})</span>
        </div>
        <AddToCartButton product={product} />
      </div>
    </div>
  )
}
