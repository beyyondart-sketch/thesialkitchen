# MEHFIL — An Indian Dining Experience

An original, Awwwards-grade digital dining experience for **MEHFIL — An Indian Dining Experience**, crafted with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis smooth scroll and an optional Supabase backend.

---

## 1. Quick Start

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# TypeScript check, ESLint & production build
npm run typecheck
npm run lint
npm run build
npm start
```

---

## 2. Brand Palette & Typography

| Role | Token | Hex |
| :--- | :--- | :--- |
| Primary Brand Identity | `--color-cherry` | `#A31632` |
| Luxurious Dark Contrast | `--color-cocoa` | `#3B2118` |
| Editorial Background | `--color-cream` | `#F5E9DA` |
| Breathing Space | `--color-ivory` | `#FFFFFF` |
| Botanical & Creative Accent | `--color-ember` | `#E86A25` |

- **Display / Headings:** `Bodoni Moda` (`--font-bodoni`)
- **Editorial Serif / Ledes:** `Cormorant Garamond` (`--font-cormorant`)
- **Body / UI Sans-Serif:** `Manrope` (`--font-manrope`)
- **Decorative Script:** `Pinyon Script` (`--font-pinyon`)

---

## 3. Customisation Guide

All brand copy, contact details, menu dishes, photography and booking links are separated into clean configuration files so you never have to hunt through components.

### A. Change the Restaurant Name, Address, Phone, Hours & Booking Links
Edit **[`src/config/site.ts`](src/config/site.ts)**:

- **`site.name` & `site.descriptor`** — Changes `"MEHFIL"` and `"An Indian Dining Experience"` everywhere (header, preloader, oversized footer wordmark, SEO titles, Open Graph and Schema.org JSON-LD).
- **`site.contact`** — Street address, city, postcode, phone number, emails, Google Maps query (`mapQuery`) and GPS coordinates.
- **`site.hours`** — 7-day opening hours (`null` for closed days). The reservation calendar automatically disables closed days and calculates bookable time slots from these hours.
- **`site.booking.externalUrl`** — Paste an OpenTable, SevenRooms, ResDiary or Tock URL here to route every `"Reserve"` button directly to your booking provider instead of the built-in reservation form.
- **`site.orderOnlineUrl`** — Paste a Deliveroo, UberEats, Supper or direct ordering link.
- **`site.menuPdf`** — Place a real menu PDF in `public/menu/mehfil-menu.pdf` and set `menuPdf: "/menu/mehfil-menu.pdf"` to reveal the **Download Printed Menu (PDF)** button on `/menu`.

### B. Edit Menu Categories, Dishes, Prices, Allergens & Signatures
Edit **[`src/content/menu.ts`](src/content/menu.ts)**:

- **`menu`** — All 8 categories (`Starters`, `Tandoor & Grills`, `Traditional Curries`, `Vegetarian`, `Biryani & Rice`, `Indian Breads`, `Desserts`, `Drinks`). Each dish supports `name`, `description`, `price`, `dietary` (`"V"`, `"VG"`, `"GF"`, `"VGO"`), `allergens` (14 major UK/EU allergens), `spice` (`0`–`3`), `signature` badge and an optional regional `note`.
- **`signatures`** — Controls the 8 dishes featured in the homepage horizontal signature showcase.

### C. Replace Photography
Edit **[`src/content/images.ts`](src/content/images.ts)**:

1. Drop new high-resolution `.jpg` or `.png` photographs into `assets-src/` using the existing filenames (or add new keys in `src/content/images.ts`).
2. Run `npm run images` to automatically convert every image into an optimised `.webp` in `public/images/` and regenerate `public/og-image.jpg`.

### D. Add Genuine Customer Reviews
Edit **[`src/content/reviews.ts`](src/content/reviews.ts)**:

- By design, the website **never displays fake customer reviews or unverified Google ratings**.
- When `reviews` is empty, the carousel displays the four pillars of the **Mehfil House Promise**.
- Once you have genuine, permissioned guest reviews, add them to the `reviews` array and optionally set `site.reviews.aggregate` in `src/config/site.ts`.

### E. Connect Supabase for Live Reservations, Private Dining Enquiries & Newsletter
1. Copy `.env.example` to `.env.local`.
2. Run **[`supabase/schema.sql`](supabase/schema.sql)** in your Supabase SQL Editor to create the `reservations`, `private_dining_enquiries` and `newsletter_subscribers` tables with Row-Level Security enabled.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (or your Vercel project environment variables).
4. Until those variables are set, every form validates on the server and responds in **clearly labelled Demo Mode** so visitors are never shown a fake confirmed reservation.
