import type { FooterContact, FooterGroup } from "./types"

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Company",
    links: [
      { label: "The Blog", href: "/blogs" },
      { label: "Terms and Conditions", href: "/page/terms-conditions" },
      { label: "Privacy Policy", href: "/page/privacy-policy" },
      { label: "Shipping Policy", href: "/page/shipping-policy" },
      { label: "Return & Refund Policy", href: "/page/return-refund-policy" },
      { label: "About Us", href: "/page/about-us" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Accounts",
    links: [
      { label: "My Account", href: "/my/orders" },
      { label: "My Orders", href: "/my/orders" },
      { label: "My Wishlist", href: "/my/wishlists" },
      { label: "Payment History", href: "/my/payments" },
      { label: "Support Ticket", href: "/support/tickets" },
      { label: "Order Tracking", href: "/track/order" },
      { label: "Update Pricelist", href: "/price-list" },
    ],
  },
  {
    title: "Showroom Location",
    links: [
      { label: "Customer Care", href: "/contact" },
      { label: "Track My Order", href: "/track/order" },
      { label: "Return & Refund", href: "/page/return-refund-policy" },
      { label: "Shipping & Delivery", href: "/page/shipping-policy" },
    ],
  },
]

export const FOOTER_CONTACT: FooterContact = {
  address: "House -1, Road-2, Lake pare, Gudaraghat, Gulshan -1, Dhaka, Bangladesh",
  phone: "01519779378",
  email: "radianbd360@gmail.com",
  facebook: "https://facebook.com/radiangiftshop",
  instagram: "https://instagram.com/radiangiftshop",
}
