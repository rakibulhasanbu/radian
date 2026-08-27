export const metadata = { title: "Checkout — Radian" }

const field =
  "w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm focus:border-[#d4145a] focus:outline-none"

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-[#222831]">Checkout</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <form className="space-y-4">
          <fieldset className="space-y-3">
            <legend className="mb-1 font-medium text-[#222831]">Delivery details</legend>
            <input className={field} placeholder="Recipient name" />
            <input className={field} placeholder="Phone number" />
            <textarea className={field} placeholder="Full delivery address" rows={3} />
            <div className="grid grid-cols-2 gap-3">
              <input className={field} type="date" />
              <select className={field} defaultValue="">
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
            {["bKash", "Nagad", "Card", "Cash on Delivery (Dhaka only)"].map((m) => (
              <label key={m} className="flex items-center gap-2 text-sm">
                <input type="radio" name="payment" /> {m}
              </label>
            ))}
          </fieldset>

          <button
            type="button"
            className="rounded-lg bg-[#470063] px-6 py-3 text-sm font-medium text-white hover:bg-[#d4145a]"
          >
            Place Order
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-[#eee] p-5">
          <h2 className="mb-3 font-medium text-[#222831]">Order summary</h2>
          <p className="text-sm text-[#666]">Your cart is empty.</p>
        </aside>
      </div>
    </div>
  )
}
