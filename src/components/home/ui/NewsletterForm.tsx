"use client"

import { Send } from "lucide-react"
import { useState } from "react"

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  if (submitted) {
    return (
      <p className="text-sm text-[#ce43ec] font-medium py-2">
        Thank you for subscribing!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Type Your E-mail"
        required
        className="h-10 min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/50 transition-colors focus:border-[#ce43ec] focus:outline-none"
      />
      <button
        type="submit"
        className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-[#ce43ec] text-white hover:bg-white hover:text-[#470063] transition-colors"
      >
        <Send className="size-4" />
      </button>
    </form>
  )
}
