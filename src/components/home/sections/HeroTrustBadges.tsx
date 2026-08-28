import { Flower2, Truck, ShieldCheck, HeartHandshake, type LucideIcon } from "lucide-react"
import type { HeroBadge } from "@/data/data"

const ICONS: Record<HeroBadge["icon"], LucideIcon> = {
  flower: Flower2,
  truck: Truck,
  shield: ShieldCheck,
  heart: HeartHandshake,
}

export function HeroTrustBadges({ badges }: { badges: HeroBadge[] }) {
  return (
    <section className="pt-3 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-[#fdf2f8] px-4 py-5 sm:px-8 sm:py-6">
          {badges.map((badge) => {
            const Icon = ICONS[badge.icon]
            return (
              <div key={badge.id} className="flex items-center gap-3">
                <span className="shrink-0 grid place-items-center size-11 rounded-full bg-white text-[#ce43ec] shadow-sm ring-1 ring-black/5">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-medium leading-snug text-[#222831]">
                  {badge.title}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
