export const metadata = { title: "Track Order — Radian" }

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-2 text-2xl font-semibold text-[#222831]">Track Your Order</h1>
      <p className="mb-6 text-sm text-[#666]">
        Enter your order ID and phone number to see delivery status.
      </p>
      <form className="space-y-3">
        <input
          className="w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm"
          placeholder="Order ID"
        />
        <input
          className="w-full rounded-lg border border-[#ccc] px-3 py-2 text-sm"
          placeholder="Phone number"
        />
        <button
          type="button"
          className="w-full rounded-lg bg-[#470063] py-2.5 text-sm font-medium text-white hover:bg-[#d4145a]"
        >
          Track Order
        </button>
      </form>
    </div>
  )
}
