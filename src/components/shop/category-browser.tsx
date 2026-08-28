"use client"

import { useMemo, useState } from "react"
import Link from "next/link"

import type { Category, Product } from "@/data/data"
import { ProductCard } from "@/components/home/ui/ProductCard"

type Sort = "default" | "latest" | "oldest" | "price-asc" | "price-desc"

const SORTS: { value: Sort; label: string }[] = [
  { value: "default", label: "Default Sorting" },
  { value: "latest", label: "Sort by Latest" },
  { value: "oldest", label: "Sort by Oldest" },
  { value: "price-asc", label: "Price Low to High" },
  { value: "price-desc", label: "Price High to Low" },
]
const PER_PAGE_OPTIONS = [16, 20, 24, 36]

export function CategoryBrowser({
  products,
  subcategories,
  totalCount,
}: {
  products: Product[]
  subcategories: Category[]
  totalCount: number
}) {
  const [sort, setSort] = useState<Sort>("default")
  const [perPage, setPerPage] = useState(16)
  const [page, setPage] = useState(1)
  const [maxPrice, setMaxPrice] = useState<number | "">("")

  const priceCeil = useMemo(
    () => products.reduce((m, p) => Math.max(m, p.price), 0),
    [products],
  )

  const filtered = useMemo(() => {
    let list = [...products]
    if (maxPrice !== "") list = list.filter((p) => p.price <= maxPrice)
    switch (sort) {
      case "latest":
        list.sort((a, b) => b.id - a.id)
        break
      case "oldest":
        list.sort((a, b) => a.id - b.id)
        break
      case "price-asc":
        list.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        list.sort((a, b) => b.price - a.price)
        break
    }
    return list
  }, [products, maxPrice, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage))
  const current = Math.min(page, pageCount)
  const start = (current - 1) * perPage
  const shown = filtered.slice(start, start + perPage)

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside className="space-y-6 text-sm">
        {subcategories.length > 0 && (
          <div>
            <h3 className="mb-2 font-semibold text-[#222831]">Category</h3>
            <ul className="space-y-1">
              {subcategories.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.slug}`} className="text-[#666] hover:text-[#d4145a]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h3 className="mb-2 font-semibold text-[#222831]">Price range</h3>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder={`Max ৳${priceCeil.toLocaleString()}`}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value ? Number(e.target.value) : "")
                setPage(1)
              }}
              className="w-full rounded border border-[#ccc] px-2 py-1"
            />
          </div>
        </div>
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-[#666]">
            Showing {filtered.length === 0 ? 0 : start + 1}-
            {Math.min(start + perPage, filtered.length)} of {totalCount} results
          </span>
          <div className="flex items-center gap-3">
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as Sort)
                setPage(1)
              }}
              className="rounded border border-[#ccc] px-2 py-1"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value))
                setPage(1)
              }}
              className="rounded border border-[#ccc] px-2 py-1"
            >
              {PER_PAGE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n} / page
                </option>
              ))}
            </select>
          </div>
        </div>

        {shown.length === 0 ? (
          <p className="py-16 text-center text-[#666]">No products match these filters.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`size-9 rounded border text-sm ${
                  current === i + 1
                    ? "border-[#470063] bg-[#470063] text-white"
                    : "border-[#ccc] text-[#222831]"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
