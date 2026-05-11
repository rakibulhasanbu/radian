import Image from "next/image"
import { ShoppingCart, Star } from "lucide-react"
import type { Product } from "@/data/home-data"

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl border border-[#cccccc] overflow-hidden hover:shadow-md transition-shadow duration-300 bg-white">
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden group">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
      </div>
      <div className="p-3">
        <h4 className="text-sm font-medium text-[#222831] leading-tight line-clamp-2 h-[40px]">
          {product.name}
        </h4>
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
        <button className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl bg-[#470063] text-white text-sm py-2.5 hover:bg-[#ce43ec] transition-colors duration-300 font-medium">
          <ShoppingCart className="size-4" />
          Add to Cart
        </button>
      </div>
    </div>
  )
}
