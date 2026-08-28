import Image from "next/image"
import type { CategoryShowcaseItem } from "@/data/data"

/**
 * "Shop By Category" — four white cards inside one soft grey panel, 2×2 on
 * desktop. The category image bleeds to the card's top and bottom edges and
 * switches side by row (row 1 image-left, row 2 image-right), mirroring the
 * live radianbd.com homepage.
 */
export function CategoryShowcase({ items }: { items: CategoryShowcaseItem[] }) {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#222831] text-center">
          Shop By Category
        </h2>
        <p className="mt-2 text-center text-sm md:text-base text-[#7c6f9c]">
          Everything You Need to Celebrate
        </p>

        <div className="mt-8 md:mt-10 rounded-[30px] bg-[#f5f3f7] p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {items.map((item, index) => {
              const imageLeft = index < 2
              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <a
                    href={`/category/${item.slug}`}
                    className={`relative shrink-0 h-48 sm:h-auto sm:w-[44%] sm:self-stretch min-h-[220px] ${
                      imageLeft ? "sm:order-first" : "sm:order-last"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 260px"
                    />
                  </a>

                  <div className="flex-1 p-5 sm:p-6">
                    <a
                      href={`/category/${item.slug}`}
                      className="text-lg font-bold text-[#222831] hover:text-[#470063] transition-colors"
                    >
                      {item.label}
                    </a>
                    <ul className="mt-3 space-y-2">
                      {item.links.map((link) => (
                        <li key={link.slug}>
                          <a
                            href={`/category/${link.slug}`}
                            className="text-sm text-[#5b5670] hover:text-[#470063] hover:underline transition-colors"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
