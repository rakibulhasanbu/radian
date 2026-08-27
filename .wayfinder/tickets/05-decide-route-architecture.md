# Decide page/route architecture for the template pages

Parent: map.md
Type: wayfinder:grilling
Status: closed
Assignee: rakibulhasanbu@gmail.com
Blocked-by: 01-inventory-pages-and-design-tokens.md

## Question

Given the page inventory from ticket 01, decide the App Router structure:

- Routes and dynamic segments: `/category/[slug]`, `/product/[slug]` (confirm
  real pattern), `/cart`, `/checkout`, `/blog`, `/blog/[slug]`, `/about`,
  `/contact`, `/track-order`, `/wishlist`, policy pages.
- Shared layout: where Header/Footer/MobileBottomNav/FloatingButtons live
  (root layout vs a `(shop)` group) so the existing home layout is reused.
- Server vs client components per route; `generateStaticParams` from the data
  arrays.
- What each template renders and which existing `src/components/home/**` parts
  are shared vs new.

## Resolution

Decided (grilling, 2026-08-27) and implemented. `pnpm build` green — 16 routes,
390 pages prerendered from the scraped catalogue.

- **Shared layout:** `(shop)` route group. `src/app/(shop)/layout.tsx` renders a
  client `ShopShell` (`src/components/home/layout/ShopShell.tsx`) holding
  Header / SearchModal / MobileMenu / CartSidebar / Footer / MobileBottomNav /
  FloatingButtons / ScrollToTop. `/auth/*` stays outside the group.
- **URLs mirror the live site exactly:** `/category/[slug]`, `/product/[slug]`,
  `/checkout`, `/blogs`, `/blog/details/[slug]`, `/page/[slug]` (CMS: about-us,
  privacy-policy, terms-conditions, shipping-policy, return-refund-policy),
  `/contact`, `/faq`, `/track/order`, `/wishlist`. Case-insensitive category
  lookup via `getCategoryBySlug`.
- **Build these 11 routes.** `/wishlist`, `/track/order`, `/checkout` are
  functional-looking static pages (form UI, empty/seeded states), no backend.
  Account pages (`/my/*`) and `/login` are **out of scope**; footer links to
  them point at `/auth/sign-in` or `#`.
- **Server-first + client islands:** pages are server components importing
  `@/data/data`, with `generateStaticParams` for `[slug]` routes. Interactive
  bits (mega-menu, cart drawer, gallery, filter/sort, add-to-cart, carousels)
  are client components. Home refactored: `src/app/(shop)/page.tsx` (server)
  renders the section components; old all-client `HomePageClient` deleted.
- **UI + cart state in redux** (store already has redux-persist): new `ui` slice
  (`cartOpen` / `searchOpen` / `mobileMenuOpen`) + `cart` slice
  (`items: CartItem[]`, persisted). `ShopShell` bridges the slice to the
  existing chrome components' prop APIs. Whether add-to-cart is truly wired vs
  visual-only is decided in ticket 08.

Files added: `src/app/(shop)/layout.tsx` + `page.tsx` (home) + the 10 route
pages (`category/[slug]`, `product/[slug]`, `blogs`, `blog/details/[slug]`,
`page/[slug]`, `contact`, `faq`, `checkout`, `track/order`, `wishlist`);
`src/components/home/layout/ShopShell.tsx`; `src/redux/slices/{ui,cart}-slice.ts`
+ store wiring. `category`/`product`/`blog` pages are real first passes wired to
the data; `checkout`/`track/order`/`wishlist` are static shells; `page/[slug]`
renders titles only pending ticket 09 for CMS copy. Prototypes 06/07/08 flesh
out category / product / cart+checkout.
