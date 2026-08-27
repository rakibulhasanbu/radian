import Image from "next/image"
import type { Category } from "@/data/data"

export function CategoryStyle1({ categories }: { categories: Category[] }) {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#222831] mb-5">Shop by Occasion</h2>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 pb-2 min-w-max">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-[#cccccc] bg-gray-50 group-hover:border-[#ce43ec] group-hover:shadow-md transition-all duration-300">
                  <Image
                    src={cat.image ?? "https://app-area.radianbd.com/category_images/gxYhb1753351799.png"}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="80px"
                  />
                </div>
                <span className="text-xs font-medium text-[#222831] text-center max-w-[80px] group-hover:text-[#470063] transition-colors leading-tight">
                  {cat.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
