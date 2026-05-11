"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import Image from "next/image"
import type { Banner } from "@/data/home-data"

export function HeroSlider({ banners }: { banners: Banner[] }) {
  return (
    <section className="pt-4 pb-2">
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 8000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="rounded-3xl overflow-hidden"
        >
          {banners.map((banner, index) => (
            <SwiperSlide key={banner.id}>
              <a href={banner.href}>
                <div className="relative w-full aspect-[16/6] md:aspect-[16/5]">
                  <Image
                    src={banner.src}
                    alt={banner.alt}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1280px"
                  />
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
