import Link from "next/link"
import { notFound } from "next/navigation"

import { PRODUCTS, getProductBySlug, getProductsByCategory } from "@/data/data"
import { ProductCard } from "@/components/home/ui/ProductCard"
import { ProductGallery } from "@/components/shop/product-gallery"
import { ProductPurchase } from "@/components/shop/product-purchase"
import { ProductTabs } from "@/components/shop/product-tabs"

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const related = getProductsByCategory(product.categories[0] ?? "")
    .filter((p) => p.slug !== product.slug)
    .slice(0, 5)

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-6">
      <nav className="mb-4 text-sm text-[#666]">
        <Link href="/" className="hover:text-[#d4145a]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span>Products</span>
        <span className="mx-2">/</span>
        <span className="text-[#222831]">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <ProductGallery images={product.images} alt={product.name} />

        <div>
          <h1 className="text-2xl font-semibold text-[#222831]">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-[#666]">
            <span>
              {product.rating.toFixed(1)} ({product.reviewCount} Reviews)
            </span>
            {product.dhakaCityOnly && (
              <span className="rounded bg-[#d4145a] px-2 py-0.5 text-xs text-white">
                Dhaka City Only
              </span>
            )}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-[#470063]">
              ৳{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-base text-gray-400 line-through">
                ৳{product.originalPrice.toLocaleString()}
              </span>
            )}
            {product.discount > 0 && (
              <span className="rounded bg-[#4caf50] px-2 py-0.5 text-xs text-white">
                Save ৳{product.discount.toLocaleString()}
              </span>
            )}
          </div>

          {product.description && (
            <p className="mt-3 text-sm text-[#252a34]">{product.description}</p>
          )}

          <ProductPurchase product={product} />
        </div>
      </div>

      <ProductTabs product={product} />

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-semibold text-[#222831]">Related Products</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
