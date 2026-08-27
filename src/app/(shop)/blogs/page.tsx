import Image from "next/image"
import Link from "next/link"

import { BLOG_POSTS } from "@/data/data"

export const metadata = { title: "All Blogs — Radian" }

export default function BlogsPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-[#222831]">All Blogs</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.id}
            href={`/blog/details/${post.slug}`}
            className="group overflow-hidden rounded-2xl border border-[#eee]"
          >
            <div className="relative aspect-video bg-gray-50">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
            <div className="p-4">
              <p className="text-xs text-[#999]">{post.date}</p>
              <h2 className="mt-1 font-medium text-[#222831] group-hover:text-[#d4145a]">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm text-[#666]">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
