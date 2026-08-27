import { FAQS } from "@/data/data"

export const metadata = { title: "FAQ — Radian" }

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-[#222831]">
        Frequently Asked Questions
      </h1>
      <div className="divide-y divide-[#eee] rounded-2xl border border-[#eee]">
        {FAQS.map((faq) => (
          <details key={faq.id} className="group px-4 py-3">
            <summary className="cursor-pointer list-none font-medium text-[#222831] marker:content-none">
              {faq.question}
            </summary>
            <p className="mt-2 whitespace-pre-line text-sm text-[#666]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
