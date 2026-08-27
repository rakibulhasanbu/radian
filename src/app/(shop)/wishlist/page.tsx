import Link from "next/link"
import { Heart } from "lucide-react"

export const metadata = { title: "My Wishlist — Radian" }

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <Heart className="mx-auto size-10 text-[#d4145a]" />
      <h1 className="mt-4 text-xl font-semibold text-[#222831]">Your wishlist is empty</h1>
      <p className="mt-2 text-sm text-[#666]">
        Save your favourite flowers and gifts here for later.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-[#470063] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#d4145a]"
      >
        Continue Shopping
      </Link>
    </div>
  )
}
