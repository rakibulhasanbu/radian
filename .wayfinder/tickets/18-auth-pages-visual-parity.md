# Sign-in / sign-up pages — visual parity with radianbd.com

Parent: map.md
Type: wayfinder:task
Status: closed
Assignee: wayfinder
Blocked-by: 05-decide-route-architecture.md

## Question

Found 2026-08-28 (user report). `/auth/sign-in` and `/auth/sign-up` still render
the **untouched SaaS starter scaffold** in `src/features/auth/**`:

- `AuthWrapper` is a two-pane split with a dark-blue marketing panel
  ("Join the Elite 1%", "Elevate your digital influence", "© 2026 Inventory —
  The Standard for Inventory Management").
- `Logo` renders the literal text `LOGO`.
- Forms are generic ("Welcome Back" / "Sign in to your account to continue",
  "Create an Account"), email + password only, link colour is blue, no brand.

The map lists "auth flows beyond the scaffold" as out of scope, but the **visual
shell** is part of the clone. This ticket covers look-and-feel only — no new
backend wiring.

Live radianbd.com (`/login`, `/register`, `/forget/password`):
- **Centered card**, no split. Soft page background, white rounded card,
  Radian logo + a lock icon at the top.
- Login: heading "Welcome Back!", subtext "Access your account securely.";
  a **phone number field + "Send OTP"** row; an **"OR"** divider; email +
  password; **"Remember me"** checkbox + **"Forgotten password?"** link on one
  row; **"Login"** button (brand purple `#470063`); **Google** button;
  footer "Don't have any account? Register account".
- Register: heading "Create New Account", subtext "Register to get started";
  phone + Send OTP; "OR" divider; name / email / password / confirm password;
  Google button; footer "Already have an account? Sign in".

## Task

- Rewrite `AuthWrapper` as a centered card (`max-w-md`, white, `rounded-2xl`,
  shadow) on `--radian-bg`, with a "Back to homepage" link. Drop the blue
  marketing pane and `motion` marketing content.
- `Logo` → real `/images/company/logo.webp` (`next/image`), `size` → dimensions.
- Rewrite `SignInForm` / `SignUpForm` to the copy + field list + brand colours
  above. Lock icon in a circular purple-tint badge.
- Phone + "Send OTP" is **presentational** (no OTP backend) — a styled inline
  button, `type="button"`, no-op for now. Note it in the resolution.
- Extend `signInFormSchema` (`phone?`, `rememberMe?`) and `signUpFormSchema`
  (`phone?`, `confirmPassword` with a `.refine` match). Keep `name`/`email`/
  `password` required so `loginAction` / `registerAction` are unaffected.
- Keep routes at `/auth/*` (Header + `MobileMenu` already link there; live's
  `/login` `/register` are not worth a redirect layer here).
- Leave `forgot-password` / `verify-email` on the shared wrapper; they inherit
  the new centered card.

## Resolution

- `Logo` now renders `logo.webp` via `next/image`; `size` maps to width
  110/130/150.
- `AuthWrapper` rebuilt: single centered column on `bg-radian-bg`, "Back to
  homepage" pill link, white `rounded-2xl` `shadow-sm` card (`max-w-md`).
  Blue pane + all marketing copy + social-proof card deleted.
- `SignInForm`: lock badge + centered `Logo`; "Welcome Back!" /
  "Access your account securely."; phone + "Send OTP" inline row (presentational,
  `type="button"`); "OR" divider; email + password; "Remember me" native
  checkbox (accent `#470063`) + "Forgotten password?" link; purple "Login"
  button; outline "Login with Google"; footer "Don't have any account?
  Register account".
- `SignUpForm`: same shell; "Create New Account" / "Register to get started";
  phone + Send OTP; "OR" divider; name / email / password / confirm password;
  Google button; footer "Already have an account? Sign in".
- Schemas extended (`phone?`, `rememberMe?`, `confirmPassword` + refine).
  Actions untouched.
- "Send OTP" / Google are visual only — no OTP or OAuth backend in this clone
  (consistent with the map's auth-out-of-scope note).

## Revision 1 (2026-08-28) — first pass was wrong

The first pass built a narrow single-column shadcn-style card. The user
pushed back ("AI slop") and supplied the actual live screenshot: radianbd.com's
login is a **wide two-panel** layout inside the storefront chrome.

Redone to match the live design:

- **`src/app/auth/layout.tsx`** (new) wraps every `/auth/*` page in `ShopShell`,
  so the site header / footer / cart tab / chat FAB show — matching the live
  page. `/auth/*` was previously chrome-less.
- **`AuthWrapper`** → one wide white `rounded-3xl` card (`max-w-5xl`, purple-tinted
  shadow). No "Back to homepage" link (the site header covers it).
- **`auth-shell.tsx`** (new) — shared `AuthHeader` (purple `rounded-2xl`
  `UserLock` badge + "Welcome Back!" / subtitle, centered), `AuthPanel`
  (`bg-[#f5f5f6]` rounded panel), `OrDivider` (vertical rule + circular "OR"
  badge on desktop, horizontal on mobile), `IconInput` (left brand-purple icon,
  optional password reveal, inline error text), `SocialFooter` ("or {verb} with"
  hairline + bare multi-colour Google G + prompt/link).
- **`SignInForm`** → header + two panels: "Login With Mobile Number" (phone +
  purple "Send OTP") | "Login With Credentials" (email/phone, password, Remember
  me + "Forgotten password?", purple "Login"). Footer: "Don't have any account?
  Register account".
- **`SignUpForm`** → "Create New Account" header + "Register With Mobile Number" |
  "Register With Credentials" (name, email, password, confirm password, "Create
  Account"). Footer: "Already have an account? Sign in".
- `otp-form` / `forgot-form` constrained to `max-w-md` inside the wide card.
- Deleted the r1 helpers `auth-divider.tsx`, `google-button.tsx`,
  `phone-otp-row.tsx`. `Logo` no longer used inside the card (site header has it).
- **Placeholder-as-label** is intentional here — it mirrors the live site;
  `aria-label` on every input covers a11y. "Send OTP" / Google remain
  presentational (no backend).

## Verification

`pnpm typecheck` / `lint` (baseline 6) / `build` (390 pages) / `check:data` green.
Visual check of `/auth/sign-in`, `/auth/sign-up`, `/auth/forgot-password`,
`/auth/verify-email` at 375 / 768 / 1440 vs the live pages still recommended.
