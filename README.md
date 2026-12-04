# CASA SOL

Website for **Casa Sol**, a fictional luxury boutique hotel in Mallorca. It's built from the Figma section designs and aims for Mediterranean warmth, an editorial layout, and slow, deliberate motion. It includes a homepage, three suite pages, a restaurant page, an interactive booking flow and an accessible photo gallery.

> **Casa Sol is a design concept.** Booking, availability, prices, the menu and the newsletter all use **demonstration data**. Nothing is reserved, charged, emailed or stored. See [Demonstration data](#demonstration-data).

## Stack

| Concern       | Choice                                                        |
| ------------- | ------------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Turbopack, Cache Components)          |
| Language      | TypeScript (strict)                                           |
| Styling       | Tailwind CSS v4 (`@theme` tokens in `globals.css`)            |
| Motion        | GSAP 3 + ScrollTrigger, `@gsap/react` (`useGSAP`)             |
| Smooth scroll | Lenis, driven by GSAP's ticker                                |
| Fonts         | Cormorant Garamond + Manrope through `next/font/google`       |
| Images        | `next/image` with static imports (blur placeholders, srcset)  |

There are no extra runtime dependencies. Dialogs use the native `<dialog>` element, and the calendar, lightbox and tabs are hand-built.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm run start
```

Set `NEXT_PUBLIC_SITE_URL` in production so canonical and Open Graph URLs are absolute. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL` automatically.

## Routes

| Route                                  | Content                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------- |
| `/`                                    | Hero → 01 Philosophy → 02 Suites → 03 Experience (with the six amenities) → 04 Dining → 05 Location → 06 Reservations |
| `/suites/garden-suite` · `sol-suite` · `terrace-suite` | Statically generated suite pages (`generateStaticParams`) |
| `/dining`                              | Restaurant page with the interactive menu and a gallery                   |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO                                                            |

Unknown suite slugs call `notFound()`. Because Cache Components streams the page shell first, the custom 404 page is served with `noindex` but an HTTP 200 status.

## Features

### Page structure & storytelling

The homepage reads as a sequence of chapters. The numbering matches the original Figma: the house, where you stay, what you do, what you eat, where it is, and how to come.

- **Experience** ("Make time for yourself.") is the page's dark chapter. It now contains the six arch-framed amenities, ordered like a day at the house: pool, spa, rooftop bar, dining, terraces, suite.
  - Earlier versions placed a separate Amenities block under the hero and showed a second full-bleed crop of the hero photograph. Both repeated content, so they were merged into this one chapter.
  - GSAP staggers the arches in: fade, arch mask, hairline draw.
  - Dining, Terraces and Suites link onward. Pool, Spa and the Rooftop Bar open a detail dialog with hours, highlights and a call to action.
- **Reservations** has a hotel-style availability bar (Arrival · Departure · Guests) and a "Good to know" accordion: check-in times, getting here, children, cancellation, accessibility. The availability bar shows dates already chosen in the booking dialog.
- Every page ends the same way: an olive reservation chapter, then the charcoal footer.

### Booking

Every "Book / Reserve" button opens the same booking dialog, through `BookingProvider` and `BookingTrigger`. That includes the compact "Book" link in the mobile navigation and the availability bar. A suite page's button preselects that suite.

1. **Dates & guests.** An accessible date-range calendar: two months on tablet and desktop, one on mobile.
   - Past dates, closed-season dates (December–March) and booked nights can't be chosen.
   - Minimum stay is 2 nights, maximum 21.
   - Range preview on hover, a live count of nights, and adult and child steppers.
2. **Suite.** A radio group with live availability for the chosen dates, capacity checks, and the total price for the stay.
3. **Your details.** Name, email, optional phone, arrival time and requests.
   - Errors show beside each field, and focus moves to the first invalid one.
   - A required checkbox confirms the guest understands it's a demonstration.
4. **Review.** Each block has an Edit link. Submitting **re-validates the whole reservation**, so stale or incomplete data can't be submitted.
5. **Confirmation.** A reference code (for example `CS-7KQ2XM`), a summary and a clear demonstration notice.

Prices update as you go: a nightly rate with season and weekend adjustments, a third-adult supplement, and the tourist tax. They appear in a sidebar on desktop and a collapsible summary bar on mobile. Progress is kept in a reducer for the whole visit, so it survives closing the dialog or changing page. The dialog code loads the first time someone opens it.

### Suite pages

Each suite page has:

- A split hero (photo plus an editorial panel)
- The suite's story and a specifications card: size, bed, view, bathroom, setting, capacity and nightly rate
- An amenities list and a gallery with a lightbox
- Links to the other suites, and a closing call to action with the suite prefilled

All suite data lives in one strongly typed module, [`src/lib/suites.ts`](src/lib/suites.ts).

### Dining

`/dining` has a menu with Breakfast, Lunch, Dinner and Drinks tabs, built on the WAI-ARIA tabs pattern:

- Arrow keys, Home and End move between tabs.
- Deep links work, for example `/dining#drinks`.
- GSAP staggers each category in when you switch.
- Each dish has a description, an illustrative price in euros, and dietary tags (V, VG, GF, DF, N) with a key.

### Gallery & lightbox

`Gallery` is an editorial grid that opens a fullscreen lightbox. `GalleryTrigger` opens the lightbox directly from a text button. The lightbox:

- Has previous and next buttons, plus arrow keys, Home and End
- Supports swipe on touch screens and mouse drag
- Shows a counter (for example "02 / 06") and a caption that screen readers announce
- Crossfades between images
- Closes on Escape and returns focus to whatever opened it

It's used on the suite pages, the dining page and the homepage Experience section.

### Route transitions

Navigation uses React's `<ViewTransition>`, which Next 16 supports without configuration.

- **Pages:** the outgoing page dissolves quickly and the incoming page settles in, using the `PageTransition` wrapper in each page.
- **Suite photographs:** a photo morphs from its homepage card into the suite page hero, because both share the name `suite-photo-<slug>`.
- **Header:** the navigation stays anchored while pages change beneath it.
- With reduced motion, every transition is instant. Browsers without the View Transitions API simply navigate.

### Navigation

- Links use `next/link` across routes. Hash links are root-relative (`/#suites`), so they work from any page.
- On the same page, hash links glide with Lenis. A capture-phase listener runs before `next/link`.
- The hero copy drifts up and dissolves as you scroll away (`ScrollFade`). Hovering a suite gently recedes the other two, on pointer devices only.
- The navbar marks the current page with `aria-current`.
- The mobile menu traps focus, closes on Escape, and is `inert` while closed.

## Architecture

```text
src/
├─ app/
│  ├─ layout.tsx               fonts, metadata, providers (SmoothScroll → Booking), nav + footer
│  ├─ page.tsx                 homepage + Hotel JSON-LD
│  ├─ suites/[slug]/page.tsx   suite pages (generateStaticParams, generateMetadata)
│  ├─ dining/page.tsx          restaurant page
│  ├─ not-found.tsx  opengraph-image.tsx  icon.svg  robots.ts  sitemap.ts
├─ components/
│  ├─ animations/   SmoothScrollProvider, PageTransition, RevealText, Reveal, RevealImage, ScrollFade, SunMotif
│  ├─ booking/      BookingProvider, BookingTrigger, BookingDialog, QuickAvailability, DateRangeCalendar,
│  │                GuestCounter, SuiteOptions, GuestDetailsForm, BookingSummary, Confirmation, state.ts
│  ├─ gallery/      Gallery, Lightbox, GalleryTrigger
│  ├─ dining/       DiningMenu
│  ├─ layout/       Navbar, Footer, NewsletterForm
│  ├─ sections/     Hero, Philosophy, Suites, Experience (+AmenitiesGrid), Dining, Location,
│  │                Booking, SplitHero, HeroBackdrop
│  └─ ui/           Button, TextLink, Modal (+CloseButton), SectionHeading, Wordmark, Media, ImagePlaceholder
├─ hooks/           useSmoothScroll (reference-counted scroll locks), useMediaQuery
└─ lib/
   ├─ suites.ts     typed suite data (single source of truth)
   ├─ booking.ts    mock availability, pricing, validation, reference codes
   ├─ dates.ts      timezone-free YYYY-MM-DD helpers and calendar grids
   ├─ menu.ts       restaurant menu and dietary codes
   ├─ amenities.ts  amenity items and their actions
   ├─ images.ts     image manifest and gallery sets
   ├─ content.ts    navigation, "Good to know" answers, island facts
   ├─ site.ts  gsap.ts  cn.ts
```

- **Server components by default.** Pages and sections render on the server. Client components are limited to motion wrappers, the navbar, dialogs, the booking flow, the gallery, the menu tabs and the forms.
- **One `Modal`** built on `<dialog>` serves the booking flow, the amenity details and the lightbox.
  - The platform provides top-layer rendering, an inert background, and focus containment and return.
  - GSAP adds the enter and exit animations, skipped under reduced motion.
  - The modal takes a reference-counted scroll lock, so overlays that overlap during transitions can't release each other's lock.
- **Hydration-safe dates.** "Today" is read only inside the client-only booking dialog, so server and client HTML never differ.

## Design system

- **Palette:** ivory `#F5F1E8`, linen `#EBE4D8`, stone `#D7C7B1`, olive `#777D59`, charcoal `#252822`, terracotta `#AA7657`.
  - **Olive-deep `#666B4B`** is used where small ivory text sits on olive. It reaches WCAG AA at 4.9:1.
  - **Terracotta-deep `#8A5A3E`** is used for error text. It reaches AA at 5.2:1 on ivory.
  - Brand terracotta is limited to accents and focus rings.
- **Type:** Cormorant Garamond Light for display, with selective italics. Manrope for body and UI. A fluid `clamp()` scale is tuned to 390, 768 and 1440 px. Figures use lining numerals wherever numbers matter.
- **Grid:** `grid-12` gives 4, 8 or 12 columns. Margins are fluid, from 20 px at 390 to 80 px at 1440.

## Animation approach

- Lenis is stepped from `gsap.ticker`, and `lenis.on("scroll", ScrollTrigger.update)` keeps triggers in sync. Touch devices keep native scrolling. Lenis resets and ScrollTrigger refreshes after each client-side navigation.
- Each component owns its animations through `useGSAP({ scope })` and `gsap.matchMedia()`, so everything is reverted on unmount.
- **Reduced motion:** no Lenis, no reveals or parallax, and dialogs open instantly.
- **No flash, no lock-out:**
  - An inline script adds `.js` to `<html>` before first paint.
  - Content is pre-hidden only when JS is running and motion is allowed.
  - If scripts never boot, a 4-second CSS fail-safe reveals everything.
- Only `transform`, `opacity` and `clip-path` are animated.

## Accessibility

- Semantic landmarks, a skip link, labelled sections, and visible focus rings.
- Dialogs are native modal dialogs. The calendar follows the ARIA grid pattern, with descriptive labels for each day, roving tabindex and full keyboard support. The menu follows the tabs pattern. Suite choice is a real radio group.
- Form errors are announced and linked to their fields with `aria-describedby`. Focus moves to the new step's heading at each step change.
- External links say they open in a new tab. There are no social links, because there are no real hotel accounts. The footer lists reception details instead.

## Demonstration data

| Feature            | What's simulated                                                                    | Where                 |
| ------------------ | ----------------------------------------------------------------------------------- | --------------------- |
| Availability       | Booked nights generated per suite and year by a seeded random generator, the same for every visitor | `lib/booking.ts`      |
| Prices             | Base rates of €620, €780 and €940; ×1.15 in Jun and Sep, ×1.3 in Jul and Aug; +10% on Fri and Sat nights; third adult €95 per night; tourist tax €4 per adult per night; children under 12 free | `lib/booking.ts`, `lib/suites.ts` |
| Reservations       | Confirmation and reference code are created in the browser. Nothing is sent, stored or charged. | `components/booking/` |
| Season             | Open April to November; minimum stay 2 nights                                       | `lib/booking.ts`      |
| Menu               | Illustrative dishes and prices in euros                                             | `lib/menu.ts`         |
| Newsletter         | Validates the email address only; nothing is collected                              | `layout/NewsletterForm.tsx` |
| Contact details    | Fictional address, phone and `casasol.example` email                                | `lib/site.ts`         |
| Policies           | Check-in times, transfer price, children and cancellation rules in "Good to know"    | `lib/content.ts`      |

To connect a real booking engine, replace `isNightAvailable`, `quote` and the submit step in `BookingDialog` with API calls. The UI depends only on those functions.

## Photography

The full art direction and asset checklist is in **[`design/PHOTOGRAPHY.md`](design/PHOTOGRAPHY.md)**. For each image it gives the exact filename, dimensions, subject, light, usage and priority.

- Every photograph lives in `public/images/` and is referenced only from [`src/lib/images.ts`](src/lib/images.ts).
- Replacing a file **with the same name** needs no code changes. Dimensions are read at build time and frames crop with `object-fit: cover`.
- A manifest entry without `src` renders an on-brand placeholder that names the missing file. None are currently in use.

## Notes

- The Figma section exports are in `design/figma/`, outside `public/`, so they are never served.
- Unknown `/suites/*` URLs are rewritten by `src/proxy.ts` to the static not-found page, so they return a genuine **404**. With Cache Components, a `notFound()` inside a streamed page could otherwise only return status 200.
- Security headers (`nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) are set in `next.config.ts`, and `X-Powered-By` is disabled.
- The Open Graph card and the Apple touch icon are prerendered at build time. The card uses vendored Cormorant Garamond (SIL OFL, in `src/assets/fonts/`).
