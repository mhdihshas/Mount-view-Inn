# Mount View Inn — Kandy

A responsive, multi-page concept website for **Mount View Inn**, a family-run 3-star inn on William Gopallawa Mawatha, Deiyannewela, Kandy, Sri Lanka (`7.2856° N, 80.6283° E`).

Built with verified property photos and publicly listed details — zero stock photography, zero fabricated amenities, and no fake backend forms.

> **Concept Preview Notice:** This preview uses publicly listed property data (Booking.com, Agoda, and Google Maps). Rates, availability, policies, and media are subject to confirmation by Mount View Inn.

## Features

- **Editorial Hero & Tabbed Booking Card:** Full-bleed Kandy hills backdrop paired with a Botanical Sage Mist card featuring **Book Stay** (dynamic date validation and Booking.com handoff) and **Direct Info** (arrival hours, phone, cash policy, and Google Maps access).
- **3D Room Ring Carousel:** Pure CSS 3D cylindrical carousel (Framer Motion + `preserve-3d`, no WebGL/Three.js) showcasing all 6 room categories with drag, arrow, and keyboard controls on desktop, opaque architectural rear shells, a touch-friendly coverflow deck on mobile, and a reduced-motion stepper fallback.
- **Global `USD` / `LKR` Currency Switcher:** Instant price conversion persisted in `localStorage` across every page and booking view. *LKR figures are approximate reference conversions; final rates are confirmed on Booking.com.*
- **Dual Theme (Light & Dark):** Tropical Kandy palette (Emerald, Terracotta Roof, Warm Sand, Botanical Sage, Champagne Gold) with a synchronized theme toggle.
- **Spatial 2.5D & Motion Choreography:** First-visit intro curtain, custom desktop hover cursor (`VIEW` / `OPEN`), clip-path shutter image reveals, scroll-linked depth stages, marquee strip, sticky scrollytelling, slide-over booking drawer, and animated route transitions — respecting `prefers-reduced-motion`.
- **6 Pages + Room Details:**
  - `/` — Home (Hero, marquee, story pair, 3D room ring, spaces & Kandy access, guest scores & quote switcher)
  - `/rooms` & `/rooms/:slug` — Room listings, side-by-side comparison table, and individual room details
  - `/facilities` — Categorized photo gallery with lightbox, verified amenities checklist, and nearby dining
  - `/location` — Landmark distances, rating tiles, and embedded Google Map
  - `/reviews` — Booking.com (`7.9 / 10`) and Google Maps (`3.8 / 5`) scores, sub-ratings, and verbatim guest quotes
  - `/contact` — Direct contact (`+94 812 228 995`), booking channels, house rules, and FAQ accordion
- **Data Integrity & Transparency:** A/C status accurately marked (`Double Room (Air-Conditioned)` and `Family Room` only), cash-only on arrival policy, Booking.com vs. Google Maps check-in/out differences noted, and smart default dates (falls back automatically once the sample window passes).
- **SEO & SPA Ready:** Inline SVG roofline favicon, Open Graph metadata, `Hotel` JSON-LD schema, and `public/_redirects` for Cloudflare Pages routing.

## Tech Stack

- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion + GPU-accelerated CSS 3D
- **Hosting Target:** Cloudflare Pages

## Project Structure

```text
├── public/
│   ├── images/          # Verified local property & room photography
│   └── _redirects       # Cloudflare Pages SPA fallback (`/* /index.html 200`)
├── src/
│   ├── components/      # Navbar, Footer, HeroBookingCard, RoomCarousel3D, BookingDrawer, motion primitives
│   ├── context/         # Theme & USD/LKR Currency contexts
│   ├── data/hotel.ts    # Centralized verified property facts, rooms, reviews, and media metadata
│   └── pages/           # Home, Rooms, RoomDetail, Facilities, Location, Reviews, Contact, 404
├── hotel-data.md        # Source reference notes
├── index.html           # SEO metadata, Open Graph tags, favicon, JSON-LD schema
└── vite.config.ts

**Live Demo:** [mount-view-inn.pages.dev](https://mount-view-inn.pages.dev)