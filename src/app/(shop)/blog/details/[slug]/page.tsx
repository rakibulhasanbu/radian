import Image from "next/image"
import { notFound } from "next/navigation"

import { BLOG_POSTS, getBlogPostBySlug } from "@/data/data"
import { RichText } from "@/components/shared/rich-text"

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-sm text-[#999]">{post.date}</p>
      <h1 className="mt-2 text-3xl font-semibold text-[#222831]">{post.title}</h1>
      <div className="relative my-6 aspect-video overflow-hidden rounded-2xl bg-gray-50">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
      </div>
      {post.content ? (
        <RichText content={post.content} />
      ) : (
        <p className="text-[#252a34]">{post.excerpt}</p>
      )}
    </article>
  )
}
