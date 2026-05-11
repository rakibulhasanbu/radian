import Image from "next/image"
import type { BannerGridItem } from "@/data/home-data"

export function BannerGrid({ banners }: { banners: BannerGridItem[] }) {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {banners.map((banner) => (
            <a
              key={banner.id}
              href={banner.href}
              className="block relative rounded-2xl overflow-hidden group"
            >
              <div className="relative w-full aspect-[16/7]">
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
