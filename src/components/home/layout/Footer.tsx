import Image from "next/image"
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react"
import { PAYMENT_ICONS } from "@/data/data"
import { NewsletterForm } from "../ui/NewsletterForm"

export function Footer() {
  return (
    <footer className="bg-[#222831] text-white">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/10">
          {/* About */}
          <div className="lg:col-span-1">
            <a href="/" className="inline-block mb-4">
              <Image
                src="/images/company/logo.webp"
                alt="Radian"
                width={130}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-sm text-gray-400 mb-4 italic">Celebrate with Elegance</p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex gap-2">
                <MapPin className="size-4 text-[#ce43ec] shrink-0 mt-0.5" />
                <span>House-1, Road-2, Lake Pare, Gulshan-1, Dhaka, Bangladesh</span>
              </li>
              <li>
                <a href="tel:+01519779378" className="flex items-center gap-2 hover:text-[#ce43ec] transition-colors">
                  <Phone className="size-4 text-[#ce43ec] shrink-0" />
                  01519779378
                </a>
              </li>
              <li>
                <a href="mailto:support@radianbd.com" className="flex items-center gap-2 hover:text-[#ce43ec] transition-colors">
                  <Mail className="size-4 text-[#ce43ec] shrink-0" />
                  support@radianbd.com
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="https://www.facebook.com/radiangiftshop" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ce43ec] hover:border-[#ce43ec] transition-colors">
                <Facebook className="size-4" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ce43ec] hover:border-[#ce43ec] transition-colors">
                <Twitter className="size-4" />
              </a>
              <a href="https://www.instagram.com/radiangiftshop" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ce43ec] hover:border-[#ce43ec] transition-colors">
                <Instagram className="size-4" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="font-semibold text-white mb-4">Company</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: "The Blog", href: "/blogs" },
                { label: "Terms & Conditions", href: "/page/terms-conditions" },
                { label: "Privacy Policy", href: "/page/privacy-policy" },
                { label: "Shipping Policy", href: "/page/shipping-policy" },
                { label: "Return & Refund", href: "/page/return-refund-policy" },
                { label: "About Us", href: "/page/about-us" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#ce43ec] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Accounts */}
          <div>
            <p className="font-semibold text-white mb-4">Accounts</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: "My Account", href: "/home" },
                { label: "My Orders", href: "/my/orders" },
                { label: "My Wishlist", href: "/my/wishlists" },
                { label: "Payment History", href: "/my/payments" },
                { label: "Support Ticket", href: "/support/tickets" },
                { label: "Order Tracking", href: "/track/order" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#ce43ec] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom */}
          <div>
            <p className="font-semibold text-white mb-4">Showroom Location</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: "Customer Care", href: "/" },
                { label: "Track My Order", href: "/track/order" },
                { label: "Return & Refund", href: "/page/return-refund-policy" },
                { label: "Shipping & Delivery", href: "/page/shipping-policy" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#ce43ec] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-semibold text-white mb-2">Sign Up Newsletter</p>
            <p className="text-sm text-gray-400 mb-1">Don&apos;t worry, we won&apos;t spam you!</p>
            <NewsletterForm />
          </div>
        </div>

        {/* Payment methods */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {PAYMENT_ICONS.map((icon) => (
            <Image
              key={icon.id}
              src={icon.src}
              alt={icon.alt}
              width={640}
              height={40}
              className="h-8 w-auto rounded bg-white px-2 py-1 object-contain"
            />
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-sm text-gray-500">
          <p>Copyright &copy; 2025 Radian. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-xs">Powered by</span>
            <a href="https://getcommerce.xyz" target="_blank" rel="noopener noreferrer"
              className="text-[#ce43ec] hover:underline text-xs font-medium">
              Getcommerce
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
