import Image from "next/image"
import type { RoundCategory } from "@/data/home-data"

export function CategoryRound({ categories }: { categories: RoundCategory[] }) {
  return (
    <section className="py-8 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#222831] mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-[#cccccc] bg-white group-hover:border-[#ce43ec] group-hover:shadow-xl transition-all duration-300">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 640px) 112px, 144px"
                />
              </div>
              <span className="font-semibold text-sm md:text-base text-[#222831] text-center group-hover:text-[#470063] transition-colors">
                {cat.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
