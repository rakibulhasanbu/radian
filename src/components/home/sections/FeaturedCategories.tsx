import Image from "next/image"
import type { OccasionCard } from "@/data/data"

/**
 * "Featured Categories" — centered heading with a row of rounded-square
 * category tiles, mirroring the live radianbd.com homepage.
 */
export function FeaturedCategories({ cards }: { cards: OccasionCard[] }) {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#222831] text-center mb-8 md:mb-10">
          Featured Categories
        </h2>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-x-4 gap-y-7">
          {cards.map((card) => (
            <a
              key={card.id}
              href={`/category/${card.slug}`}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative w-full aspect-square rounded-[28px] overflow-hidden bg-[#fdf2f8] shadow-sm ring-1 ring-black/5 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <Image
                  src={card.image}
                  alt={card.label}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 12vw"
                />
              </div>
              <span className="text-sm font-medium text-[#222831] text-center leading-tight group-hover:text-[#470063] transition-colors">
                {card.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
