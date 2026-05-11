import type { SubCategory } from "@/data/home-data"

export function CategoryList({ subCategories }: { subCategories: SubCategory[] }) {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#222831] mb-5">Browse Categories</h2>
        <div className="flex flex-wrap gap-2">
          {subCategories.map((cat) => (
            <a
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="px-4 py-2 rounded-full border border-[#cccccc] text-sm font-medium text-[#252a34] bg-white hover:bg-[#470063] hover:text-white hover:border-[#470063] transition-all duration-200"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
