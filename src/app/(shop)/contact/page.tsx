import { Mail, MapPin, Phone } from "lucide-react"

import { FOOTER_CONTACT } from "@/data/data"

export const metadata = { title: "Contact Us — Radian" }

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-[#222831]">Contact Us</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-4 text-sm text-[#252a34]">
          <li className="flex gap-3">
            <MapPin className="size-5 shrink-0 text-[#d4145a]" />
            {FOOTER_CONTACT.address}
          </li>
          <li className="flex gap-3">
            <Phone className="size-5 shrink-0 text-[#d4145a]" />
            <a href={`tel:${FOOTER_CONTACT.phone}`}>{FOOTER_CONTACT.phone}</a>
          </li>
          <li className="flex gap-3">
            <Mail className="size-5 shrink-0 text-[#d4145a]" />
            <a href={`mailto:${FOOTER_CONTACT.email}`}>{FOOTER_CONTACT.email}</a>
          </li>
        </ul>

        <form className="space-y-3">
          <input
            className="w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm"
            placeholder="Your name"
          />
          <input
            className="w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm"
            placeholder="Email"
            type="email"
          />
          <textarea
            className="w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm"
            placeholder="Message"
            rows={5}
          />
          <button
            type="button"
            className="rounded-lg bg-[#470063] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#d4145a]"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
