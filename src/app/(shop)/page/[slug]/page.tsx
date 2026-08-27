import { notFound } from "next/navigation"

import { SITE_PAGES, getSitePageBySlug } from "@/data/data"
import { RichText } from "@/components/shared/rich-text"

export function generateStaticParams() {
  return SITE_PAGES.map((p) => ({ slug: p.slug }))
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getSitePageBySlug(slug)
  if (!page) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-semibold text-[#222831]">{page.title}</h1>
      <RichText content={page.content} />
    </div>
  )
}
