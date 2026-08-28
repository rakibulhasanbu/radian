import Link from "next/link"
import { notFound } from "next/navigation"

import { CATEGORIES, getCategoryBySlug, getProductsByCategory } from "@/data/data"
import { CategoryBrowser } from "@/components/shop/category-browser"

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
  const subcategories = CATEGORIES.filter(
    (c) => c.parentSlug === category.slug && c.type === "category",
  )

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-6">
      <nav className="mb-4 text-sm text-[#666]">
        <Link href="/" className="hover:text-[#d4145a]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#222831]">{category.name}</span>
      </nav>

      <h1 className="mb-5 text-2xl font-semibold text-[#222831]">{category.name}</h1>

      <CategoryBrowser
        products={products}
        subcategories={subcategories}
        totalCount={products.length || category.resultCount}
      />
    </div>
  )
}
