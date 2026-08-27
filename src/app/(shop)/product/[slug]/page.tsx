import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { PRODUCTS, getProductBySlug } from "@/data/data"
import { RichText } from "@/components/shared/rich-text"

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
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-gray-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-[#222831]">{product.name}</h1>
          {product.dhakaCityOnly && (
            <span className="mt-2 inline-block rounded bg-[#d4145a] px-2 py-1 text-xs text-white">
              Dhaka City Only
            </span>
          )}
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-[#470063]">
              ৳{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-base text-gray-400 line-through">
                ৳{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm text-[#252a34]">{product.description}</p>

          {product.specification.length > 0 && (
            <table className="mt-6 w-full text-sm">
              <tbody>
                {product.specification.map((s, i) => (
                  <tr key={i} className="border-b border-[#eee]">
                    <td className="py-2 pr-4 text-[#666]">{s.item}</td>
                    <td className="py-2 font-medium text-[#222831]">{s.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {product.content && (
        <section className="mt-10">
          <h2 className="mb-3 text-lg font-semibold text-[#222831]">Product Details</h2>
          <RichText content={product.content} />
        </section>
      )}
    </div>
  )
}
