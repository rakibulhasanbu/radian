"use client"

import { X, ChevronRight } from "lucide-react"
import Image from "next/image"

type MobileMenuProps = {
  isOpen: boolean
  onClose: () => void
}

const MENU_LINKS = [
  { label: "Flowers", slug: "flowers" },
  { label: "Chocolate", slug: "chocolate" },
  { label: "Balloons", slug: "balloons" },
  { label: "Combos", slug: "combos" },
  { label: "Gifts", slug: "gifts" },
  { label: "Birthday", slug: "birthday" },
  { label: "Anniversary", slug: "anniversary" },
  { label: "Valentine's Day", slug: "valentines-day" },
  { label: "Mother's Day", slug: "mothers-day" },
  { label: "For Him", slug: "for-him" },
  { label: "For Her", slug: "for-her" },
  { label: "Same Day Delivery", slug: "same-day-delivery" },
  { label: "Corporate Gifts", slug: "corporate-flowers" },
]

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[60] bg-black/40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 left-0 h-full w-72 z-[70] bg-white shadow-2xl flex flex-col overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#cccccc]">
          <Image
            src="https://app-area.radianbd.com/company_logo/gMVbz1752065174.webp"
            alt="Radian"
            width={120}
            height={36}
            className="h-9 w-auto object-contain"
          />
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="size-5 text-[#222831]" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-3">
          {MENU_LINKS.map((link) => (
            <a
              key={link.slug}
              href={`/category/${link.slug}`}
              className="flex items-center justify-between px-5 py-3 text-sm font-medium text-[#222831] hover:bg-purple-50 hover:text-[#470063] transition-colors border-b border-gray-50"
            >
              {link.label}
              <ChevronRight className="size-4 text-gray-400" />
            </a>
          ))}
        </nav>

        {/* Footer links */}
        <div className="border-t border-[#cccccc] p-4 space-y-2">
          <a href="/page/about-us" className="block text-sm text-[#252a34] hover:text-[#470063] py-1">About Us</a>
          <a href="/contact" className="block text-sm text-[#252a34] hover:text-[#470063] py-1">Contact Us</a>
          <a href="/auth/sign-in" className="block text-sm text-[#252a34] hover:text-[#470063] py-1">Sign In</a>
        </div>
      </div>
    </>
  )
}
