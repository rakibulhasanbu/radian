"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronUp } from "lucide-react"

const RADIUS = 34
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const circleRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? scrollTop / docHeight : 0

      setVisible(scrollTop > 300)

      if (circleRef.current) {
        const dashArray = pct * CIRCUMFERENCE
        circleRef.current.style.strokeDasharray = `${dashArray} ${CIRCUMFERENCE}`
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [mounted])

  if (!mounted || !visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-20 md:bottom-6 left-4 md:left-auto md:right-20 z-40 w-11 h-11 rounded-full bg-[#470063] text-white shadow-lg flex items-center justify-center hover:bg-[#ce43ec] transition-colors"
      aria-label="Scroll to top"
    >
      <svg
        viewBox="0 0 70 70"
        className="absolute inset-0 w-full h-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          ref={circleRef}
          fill="transparent"
          stroke="#ce43ec"
          strokeWidth="3"
          strokeLinecap="round"
          cx="35"
          cy="35"
          r={RADIUS}
          strokeDasharray={`0 ${CIRCUMFERENCE}`}
        />
      </svg>
      <ChevronUp className="size-5 relative z-10" />
    </button>
  )
}
