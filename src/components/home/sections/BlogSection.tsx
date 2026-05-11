"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import Image from "next/image"
import { ArrowRight, Calendar } from "lucide-react"
import type { BlogPost } from "@/data/home-data"

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#222831]">From Our Blog</h2>
          <a
            href="/blogs"
            className="text-sm font-medium text-[#470063] hover:text-[#ce43ec] transition-colors flex items-center gap-1"
          >
            View All <ArrowRight className="size-4" />
          </a>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {posts.map((post) => (
            <SwiperSlide key={post.id}>
              <a href={`/blog/${post.slug}`} className="block group">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                    <Calendar className="size-3.5" />
                    {post.date}
                  </div>
                  <h3 className="font-semibold text-[#222831] text-sm leading-tight mb-2 group-hover:text-[#470063] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#252a34] line-clamp-2 mb-3">{post.excerpt}</p>
                  <span className="text-xs font-semibold text-[#470063] group-hover:text-[#ce43ec] transition-colors flex items-center gap-1">
                    Read More <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
