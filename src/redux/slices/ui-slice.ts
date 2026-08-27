import { createSlice } from "@reduxjs/toolkit"

/** Open/close state for the storefront chrome overlays (cart drawer, search
 *  modal, mobile menu). Lives in redux so any page can trigger them. */
type UiState = {
  cartOpen: boolean
  searchOpen: boolean
  mobileMenuOpen: boolean
}

const initialState: UiState = {
  cartOpen: false,
  searchOpen: false,
  mobileMenuOpen: false,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openCart: (s) => {
      s.cartOpen = true
    },
    closeCart: (s) => {
      s.cartOpen = false
    },
    openSearch: (s) => {
      s.searchOpen = true
    },
    closeSearch: (s) => {
      s.searchOpen = false
    },
    openMobileMenu: (s) => {
      s.mobileMenuOpen = true
    },
    closeMobileMenu: (s) => {
      s.mobileMenuOpen = false
    },
  },
})

export const {
  openCart,
  closeCart,
  openSearch,
  closeSearch,
  openMobileMenu,
  closeMobileMenu,
} = uiSlice.actions

export default uiSlice.reducer
