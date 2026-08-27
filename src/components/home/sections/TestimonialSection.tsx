"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import { Star } from "lucide-react"
import type { Testimonial } from "@/data/data"

function QuoteIcon() {
  return (
    <svg className="size-8 text-[#ce43ec] opacity-40 mb-3" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  )
}

export function TestimonialSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="py-10 bg-[#f9f0fb]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#222831] mb-6 text-center">
          What Our Customers Say
        </h2>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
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
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#cccccc] h-full">
                <QuoteIcon />
                <p className="text-sm text-[#252a34] leading-relaxed mb-4 line-clamp-4">{t.text}</p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < t.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-[#222831] text-sm">{t.author}</p>
                  <p className="text-xs text-gray-400">Verified Customer</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
