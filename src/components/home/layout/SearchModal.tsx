"use client"

import { AnimatePresence, motion } from "motion/react"
import { Search, X } from "lucide-react"
import { useRef, useEffect } from "react"

type SearchModalProps = {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [isOpen, onClose])

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-black/30"
              onClick={onClose}
            />

            {/* Modal */}
            <motion.div
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 left-0 right-0 z-[65] bg-white shadow-xl p-4"
            >
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-3 mb-3">
                  <p className="font-semibold text-[#222831]">Search Products</p>
                  <button
                    onClick={onClose}
                    className="ml-auto p-1.5 rounded-full hover:bg-red-50 hover:text-red-500 text-gray-500 transition-colors"
                  >
                    <X className="size-5" />
                  </button>
                </div>
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search flowers, gifts, chocolates..."
                    className="w-full h-11 pl-4 pr-12 rounded-full border border-[#cccccc] bg-gray-50 text-sm text-[#222831] placeholder:text-gray-400 focus:outline-none focus:border-[#470063] focus:bg-white transition-colors"
                  />
                  <button className="absolute right-1 top-1 h-9 w-9 flex items-center justify-center rounded-full bg-[#470063] text-white hover:bg-[#ce43ec] transition-colors">
                    <Search className="size-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
