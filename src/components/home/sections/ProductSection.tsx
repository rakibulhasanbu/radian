import type { ProductRail } from "@/data/data"
import { getProductBySlug } from "@/data/data"
import { ProductCard } from "../ui/ProductCard"

/**
 * Homepage product rail — renders at most two rows (10 cards at `lg`),
 * the rest live behind "View All". Products resolve from `rail.productSlugs`.
 */
export function ProductSection({ rail }: { rail: ProductRail }) {
  const products = rail.productSlugs
    .map(getProductBySlug)
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 10)

  const viewAllHref = rail.viewAllSlug ? `/category/${rail.viewAllSlug}` : undefined

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#222831]">{rail.title}</h2>
          {viewAllHref && (
            <a
              href={viewAllHref}
              className="text-sm font-medium text-[#470063] hover:text-[#ce43ec] transition-colors"
            >
              View All &rarr;
            </a>
          )}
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
