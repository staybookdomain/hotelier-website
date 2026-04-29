# Hotel Template — Single & Chain Mode Design

**Date:** 2026-04-15  
**Status:** Approved

---

## Overview

The hotel template must work for two types of partners:

1. **Single hotel** — one property, one booking URL, "Book Now" goes straight to an iframe page
2. **Hotel chain** — multiple properties under one brand, "Book Now" goes to a property selection page first

Both modes live in the same codebase. Mode is set by a developer at deploy time via a single field in `lib/config.ts`. No runtime subdomain detection, no API calls, no environment variable switching.

---

## Config Schema (`lib/config.ts`)

Add a `mode` field and a `chain` block alongside the existing `hotel` block. The `booking` block replaces `engineUrl` with `hotelSlug` + `baseUrl`.

```ts
export const CONFIG = {
  mode: "single" as "single" | "chain",

  // ── Single mode fields (used when mode === "single") ─────────
  hotel: {
    name: string,
    tagline: string,
    description: string,
    logoUrl: string,
    heroImageUrl: string,
    galleryImages: string[],
  },

  // ── Chain mode fields (used when mode === "chain") ───────────
  chain: {
    name: string,          // brand name, e.g. "Revmax Hotels"
    tagline: string,
    logoUrl: string,
    heroImageUrl: string,
    properties: Array<{
      slug: string,        // e.g. "revmax-hotel-delhi"
      name: string,        // e.g. "Revmax Hotel Delhi"
      location: string,    // e.g. "New Delhi"
      description: string, // 2-3 sentence summary
      imageUrl: string,    // hero image for the property card
    }>,
  },

  booking: {
    baseUrl: "https://staybook.in/hotels",
    hotelSlug: string,     // single mode: the one hotel's slug
  },

  // contact, brand, rooms, social — unchanged
};
```

### `buildBookingUrl(slug: string): string`

Exported helper from `lib/config.ts`. Constructs the full iframe URL with today/tomorrow defaults:

```
https://staybook.in/hotels/{slug}/rooms?checkin={today}&checkout={tomorrow}&num_nights=1&num_guests=2
```

Date format: `DD-MM-YYYY` (matching the example URL pattern).

---

## Routing & Page Structure

### Single mode — "Book Now" flow

```
Navbar "Book Now"
  → /book?slug={CONFIG.booking.hotelSlug}
    → Full-page iframe via buildBookingUrl(slug)
```

### Chain mode — "Book Now" flow

```
Navbar "Book Now"
  → /properties
    → Property cards (name, location, image, description, "Book Now")
      → /book?slug={property.slug}
        → Full-page iframe via buildBookingUrl(slug)
```

---

## New Pages

### `/book` — `app/book/page.tsx`

- Reads `slug` from URL search params (`?slug=...`)
- Renders a thin header bar: hotel/chain name on the left, a `← Back` button on the right
- Iframe fills `calc(100vh - header height)` — full remaining viewport
- Uses `buildBookingUrl(slug)` to construct the `src`
- Single mode: header shows `CONFIG.hotel.name`; chain mode: shows `CONFIG.chain.name`
- If `slug` is missing, redirects to `/` (defensive fallback)

### `/properties` — `app/properties/page.tsx`

- Chain mode only. If `CONFIG.mode === "single"`, redirect to `/`
- Hero banner: `CONFIG.chain.heroImageUrl`, chain name, tagline
- Responsive grid of property cards below
- Each card: aspect-video hero image, serif property name, location (MapPin icon), 2-3 line description (line-clamp-3), "Book Now" button → `/book?slug={property.slug}`

---

## Modified Files

| File | Change |
|------|--------|
| `lib/config.ts` | Add `mode`, `chain`, update `booking`, export `buildBookingUrl` |
| `components/layout/Navbar.tsx` | "Book Now" href switches on `CONFIG.mode` |
| `app/page.tsx` | Hero & CTA buttons become `<Link>` to `/book?slug=...` instead of `open()` calls |
| `components/BookingModal.tsx` | **Deleted** |
| `components/BookingModalProvider.tsx` | **Deleted** |
| `app/layout.tsx` | Remove `BookingModalProvider` wrapper |

## New Files

| File | Purpose |
|------|---------|
| `app/book/page.tsx` | Full-page iframe booking page |
| `app/properties/page.tsx` | Chain property selection page |

---

## Constraints & Notes

- All styling via Tailwind CSS — no inline `style={{}}` except for dynamic brand colors from `CONFIG.brand`
- No date picker on the marketing site — dates are defaults, booking engine handles selection
- The `/book` page is a real navigable page, so the browser back button works naturally
- `BookingModalProvider` context is removed from `app/layout.tsx` — no orphaned context references
