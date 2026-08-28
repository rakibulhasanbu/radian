import { MapPin, Bike } from "lucide-react"

/**
 * "2 Hr Delivery Across Dhaka" promotional banner. Pure CSS composition —
 * no external artwork — matching the pink promo strip on radianbd.com.
 */
export function DeliveryPromo() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#fbcfe8] via-[#f9a8d4] to-[#f472b6] px-6 py-10 sm:px-12 sm:py-14">
          <Bike
            className="pointer-events-none absolute -right-6 -bottom-6 size-48 text-white/25 sm:size-64"
            strokeWidth={1}
          />
          <MapPin
            className="pointer-events-none absolute right-10 top-6 size-10 text-white/50 sm:size-14"
            strokeWidth={1.5}
          />

          <div className="relative max-w-xl">
            <div className="flex items-end gap-3">
              <span className="text-6xl sm:text-7xl font-extrabold leading-none text-[#470063]">
                2hr
              </span>
              <span className="pb-2 text-xl sm:text-2xl font-bold text-[#7a1e63]">
                Delivery
                <br />
                Across Dhaka
              </span>
            </div>
            <p className="mt-5 inline-block rounded-full bg-[#470063] px-4 py-2 text-xs sm:text-sm font-medium text-white">
              From bouquets to surprise gifts — Radian delivers happiness across Dhaka city
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
