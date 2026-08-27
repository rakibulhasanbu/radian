import Link from "next/link"
import { notFound } from "next/navigation"

import { CATEGORIES, getCategoryBySlug, getProductsByCategory } from "@/data/data"
import { ProductCard } from "@/components/home/ui/ProductCard"

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }))
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const products = getProductsByCategory(category.name)

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-6">
      <nav className="mb-4 text-sm text-[#666]">
        <Link href="/" className="hover:text-[#d4145a]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#222831]">{category.name}</span>
      </nav>

      <h1 className="mb-1 text-2xl font-semibold text-[#222831]">{category.name}</h1>
      <p className="mb-6 text-sm text-[#666]">
        Showing {products.length} of {category.resultCount} results
      </p>

      {products.length === 0 ? (
        <p className="py-16 text-center text-[#666]">
          No products in this category yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
