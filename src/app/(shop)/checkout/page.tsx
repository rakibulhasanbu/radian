"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { useAppSelector } from "@/redux/hook"
import { selectCartSubtotal } from "@/redux/slices/cart-slice"

const field =
  "w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm focus:border-[#d4145a] focus:outline-none"
const DELIVERY = 80

export default function CheckoutPage() {
  const items = useAppSelector((s) => s.cart.items)
  const subtotal = selectCartSubtotal(items)
  const [placed, setPlaced] = useState(false)

  const total = subtotal + (items.length ? DELIVERY : 0)

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-[#222831]">Checkout</h1>

      {placed ? (
        <div className="rounded-2xl border border-[#34be82] bg-[#34be8214] p-8 text-center">
          <p className="text-lg font-semibold text-[#222831]">Thank you! Your order has been placed.</p>
          <p className="mt-1 text-sm text-[#666]">
            This is a static demo — no real order was created.
          </p>
          <Link href="/" className="mt-4 inline-block text-sm font-medium text-[#470063]">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              setPlaced(true)
            }}
          >
            <fieldset className="space-y-3">
              <legend className="mb-1 font-medium text-[#222831]">Delivery details</legend>
              <input className={field} placeholder="Recipient name" required />
              <input className={field} placeholder="Phone number" required />
              <textarea className={field} placeholder="Full delivery address" rows={3} required />
              <div className="grid grid-cols-2 gap-3">
                <input className={field} type="date" required />
                <select className={field} defaultValue="" required>
                  <option value="" disabled>
                    Delivery slot
                  </option>
                  <option>Morning (9am–12pm)</option>
                  <option>Afternoon (12pm–4pm)</option>
                  <option>Evening (4pm–9pm)</option>
                </select>
              </div>
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="mb-1 font-medium text-[#222831]">Payment method</legend>
              {["bKash", "Nagad", "Card", "Cash on Delivery (Dhaka only)"].map((m, i) => (
                <label key={m} className="flex items-center gap-2 text-sm">
                  <input type="radio" name="payment" defaultChecked={i === 0} /> {m}
                </label>
              ))}
            </fieldset>

            <button
              type="submit"
              disabled={items.length === 0}
              className="rounded-lg bg-[#470063] px-6 py-3 text-sm font-medium text-white hover:bg-[#d4145a] disabled:opacity-50"
            >
              Place Order
            </button>
          </form>

          <aside className="h-fit rounded-2xl border border-[#eee] p-5">
            <h2 className="mb-3 font-medium text-[#222831]">Order summary</h2>
            {items.length === 0 ? (
              <p className="text-sm text-[#666]">
                Your cart is empty. <Link href="/" className="text-[#470063]">Browse products</Link>.
              </p>
            ) : (
              <>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.slug} className="flex gap-3">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded bg-gray-50">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                      </div>
                      <div className="min-w-0 flex-1 text-sm">
                        <p className="line-clamp-1 text-[#222831]">{item.name}</p>
                        <p className="text-[#666]">
                          {item.quantity} × ৳{item.price.toLocaleString()}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 space-y-1 border-t border-[#eee] pt-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#666]">Subtotal</dt>
                    <dd>৳{subtotal.toLocaleString()}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#666]">Delivery</dt>
                    <dd>৳{DELIVERY}</dd>
                  </div>
                  <div className="flex justify-between font-semibold text-[#222831]">
                    <dt>Total</dt>
                    <dd>৳{total.toLocaleString()}</dd>
                  </div>
                </dl>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
