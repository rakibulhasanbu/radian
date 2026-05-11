import type { Product } from "@/data/home-data"
import { ProductCard } from "../ui/ProductCard"

export function ProductSection({ products }: { products: Product[] }) {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#222831]">Popular Products</h2>
          <a
            href="/products"
            className="text-sm font-medium text-[#470063] hover:text-[#ce43ec] transition-colors"
          >
            View All &rarr;
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
