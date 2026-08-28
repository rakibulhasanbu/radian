"use client";

import Image from "next/image";

import type { Banner } from "@/data/data";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export function HeroSlider({ banners }: { banners: Banner[] }) {
  return (
    <section className="pt-4 pb-2">
      <div className="mx-auto max-w-7xl px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 8000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="overflow-hidden rounded-3xl"
        >
          {banners.map((banner, index) => (
            <SwiperSlide key={banner.id}>
              <a href={banner.href}>
                <div className="relative aspect-[16/6] w-full md:aspect-[16/5] lg:aspect-[16/6]">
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
  );
}
