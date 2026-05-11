"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export function SeoContent() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="py-10 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#222831] mb-4">
          Best Flower Shop in Bangladesh — Radian Flower & Gift Shop
        </h2>
        <div className={`text-sm text-[#252a34] leading-relaxed space-y-3 overflow-hidden transition-all duration-500 ${expanded ? "" : "max-h-[80px]"}`}>
          <p>
            Welcome to Radian Flower &amp; Gift Shop — your trusted destination for premium fresh flowers,
            personalized bouquets, and thoughtful gift hampers in Bangladesh. We deliver happiness across
            Dhaka with same-day delivery options for all occasions including birthdays, anniversaries,
            Valentine&apos;s Day, Mother&apos;s Day, and more.
          </p>
          <p>
            Our collection includes hand-crafted rose bouquets, exotic lily arrangements, luxury gift
            boxes, chocolate hampers, balloon bouquets, and corporate gifting solutions. Every arrangement
            is made with the freshest blooms sourced directly from premium growers.
          </p>
          <p>
            Whether you&apos;re searching for the perfect birthday surprise, a romantic anniversary gift, or
            a heartfelt way to say &quot;thank you&quot;, Radian has something special for every occasion. Our
            dedicated team ensures your flowers arrive fresh, beautifully packaged, and right on time.
          </p>
          <p>
            Order online and enjoy fast delivery throughout Dhaka, Gulshan, Banani, Dhanmondi, Mirpur,
            Uttara, and surrounding areas. We also offer nationwide delivery for selected products.
            Contact us via WhatsApp or call us directly for custom orders and corporate bulk pricing.
          </p>
        </div>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#470063] hover:text-[#ce43ec] transition-colors"
        >
          {expanded ? (
            <>Read Less <ChevronUp className="size-4" /></>
          ) : (
            <>Read More <ChevronDown className="size-4" /></>
          )}
        </button>
      </div>
    </section>
  )
}
