"use client"

import { useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { OccasionCard } from "@/data/data"

/**
 * "Shop By Occasions & Relationss" — arched portrait cards in a horizontal
 * carousel with side arrows, mirroring the live radianbd.com homepage.
 */
export function OccasionRelations({ cards }: { cards: OccasionCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#222831] text-center">
          Shop By Occasions &amp; Relationss
        </h2>
        <p className="mt-2 text-center text-sm md:text-base text-[#7c6f9c]">
          Surprise Your Loved Ones
        </p>

        <div className="relative mt-8 md:mt-10">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Previous"
            className="absolute -left-2 md:-left-4 top-[42%] -translate-y-1/2 z-10 size-10 rounded-full bg-[#e9d5ff] text-[#470063] flex items-center justify-center shadow-md hover:bg-[#dcc3f7] transition-colors"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide pb-2"
          >
            {cards.map((card) => (
              <a
                key={card.id}
                href={`/category/${card.slug}`}
                className="shrink-0 snap-start w-[240px] sm:w-[260px] group"
              >
                <div className="relative h-[340px] sm:h-[360px] overflow-hidden rounded-t-[120px] rounded-b-3xl bg-gray-100">
                  <Image
                    src={card.image}
                    alt={card.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="260px"
                  />
                </div>
                <p className="mt-3 text-center font-semibold text-[#222831] group-hover:text-[#470063] transition-colors">
                  {card.label}
                </p>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Next"
            className="absolute -right-2 md:-right-4 top-[42%] -translate-y-1/2 z-10 size-10 rounded-full bg-[#e9d5ff] text-[#470063] flex items-center justify-center shadow-md hover:bg-[#dcc3f7] transition-colors"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
