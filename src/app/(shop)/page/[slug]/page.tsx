import { notFound } from "next/navigation"

/**
 * CMS pages (/page/about-us, /page/privacy-policy, ...). Real body copy is
 * populated by wayfinder ticket 09 (static pages scope + content source);
 * for now these resolve with a title so the route architecture is verifiable.
 */
const CMS_PAGES: Record<string, string> = {
  "about-us": "About Us",
  "privacy-policy": "Privacy Policy",
  "terms-conditions": "Terms & Conditions",
  "shipping-policy": "Shipping Policy",
  "return-refund-policy": "Return & Refund Policy",
}

export function generateStaticParams() {
  return Object.keys(CMS_PAGES).map((slug) => ({ slug }))
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const title = CMS_PAGES[slug]
  if (!title) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-[#222831]">{title}</h1>
      <p className="mt-4 text-sm text-[#666]">Content coming soon.</p>
    </div>
  )
}
