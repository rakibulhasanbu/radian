"use client"

import { useState } from "react"

import type { Product } from "@/data/data"
import { RichText } from "@/components/shared/rich-text"

const TABS = ["Specification", "Description", "Customer Reviews"] as const

export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Specification")

  return (
    <section className="mt-10">
      <div className="flex gap-6 border-b border-[#eee]">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 pb-2 text-sm font-medium ${
              tab === t
                ? "border-[#d4145a] text-[#222831]"
                : "border-transparent text-[#666]"
            }`}
          >
            {t === "Customer Reviews" ? `Customer Reviews (${product.reviewCount})` : t}
          </button>
        ))}
      </div>

      <div className="py-5">
        {tab === "Specification" &&
          (product.specification.length ? (
            <table className="w-full text-sm">
              <tbody>
                {product.specification.map((s, i) => (
                  <tr key={i} className="border-b border-[#eee]">
                    <td className="py-2 pr-4 text-[#666]">{s.item}</td>
                    <td className="py-2 font-medium text-[#222831]">{s.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-sm text-[#666]">No specification listed.</p>
          ))}

        {tab === "Description" &&
          (product.content ? (
            <RichText content={product.content} />
          ) : (
            <p className="text-sm text-[#666]">{product.description || "No description."}</p>
          ))}

        {tab === "Customer Reviews" && (
          <p className="text-sm text-[#666]">No reviews yet.</p>
        )}
      </div>
    </section>
  )
}
