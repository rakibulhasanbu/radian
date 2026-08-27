import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

/** A line item in the cart. Mirrors the fields a cart row / checkout summary
 *  needs from a Product, kept flat so it can be persisted on its own. */
export type CartItem = {
  slug: string
  name: string
  image: string
  price: number
  quantity: number
}

type CartState = {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (s, a: PayloadAction<Omit<CartItem, "quantity"> & { quantity?: number }>) => {
      const qty = a.payload.quantity ?? 1
      const existing = s.items.find((i) => i.slug === a.payload.slug)
      if (existing) {
        existing.quantity += qty
      } else {
        s.items.push({ ...a.payload, quantity: qty })
      }
    },
    removeItem: (s, a: PayloadAction<string>) => {
      s.items = s.items.filter((i) => i.slug !== a.payload)
    },
    updateQuantity: (s, a: PayloadAction<{ slug: string; quantity: number }>) => {
      const item = s.items.find((i) => i.slug === a.payload.slug)
      if (item) item.quantity = Math.max(1, a.payload.quantity)
    },
    clearCart: (s) => {
      s.items = []
    },
  },
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions

export const selectCartCount = (items: CartItem[]) =>
  items.reduce((n, i) => n + i.quantity, 0)

export const selectCartSubtotal = (items: CartItem[]) =>
  items.reduce((n, i) => n + i.price * i.quantity, 0)

export default cartSlice.reducer
