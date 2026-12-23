# Online Booking

Visitors book appointments on the appointments page, which embeds the San Diego office's Microsoft Bookings calendar.

Booking is available for the San Diego office only, so the page is on the English site only, at `/appointments`. The
Spanish site, which shows the Tijuana office, has no booking page or booking links.

## Page

The page is `src/features/booking/pages/BookOnlinePage.tsx`. It shows:

- a heading and a short introduction, which says that appointments are at the San Diego office
- the Microsoft Bookings calendar in an iframe, loaded only after the visitor selects **Show booking calendar**
  (`src/features/booking/components/BookingCalendar.tsx`)
- a "Schedule online" link that opens the same calendar in a new tab, for visitors who have trouble with the
  embedded calendar

The calendar's own text comes from Microsoft Bookings, not from the site's message catalogs.

## Loading on Request

Microsoft receives the visitor's IP address and may set cookies when the calendar loads. The compliance rules say a
third party loads only after the visitor asks for it (see [Compliance](../guides/compliance.md)), so the page first
shows a short notice and a **Show booking calendar** button, like the contact page's map. Selecting the button loads
the iframe and moves focus to it. The choice is not stored: it lasts for the visit to the page.

The privacy policy (`src/features/privacy/privacy-policy.content.ts`) describes the calendar in both languages: when
it loads, what Microsoft receives, and that the details a visitor enters to book reach the business through Microsoft
Bookings. Update it if the booking tool or its behavior changes.

## English Only

`SINGLE_LOCALE_PAGES` in `src/i18n/locales.ts` lists `/appointments` as an `en-US` page with `/contact` as its
fallback. That entry drives the rest:

| Where                | English site                 | Spanish site                              |
| -------------------- | ---------------------------- | ----------------------------------------- |
| Route (`App.tsx`)    | `/appointments` is mounted   | `/es/appointments` shows "Page not found" |
| Header               | "Book Online" nav link       | No booking link                           |
| Service detail pages | "Book Online" button         | Call button only                          |
| Language switcher    | Spanish flag → `/es/contact` | Not applicable                            |
| hreflang and sitemap | `en-US` alternate only       | Not listed                                |

The Spanish catalog still holds the booking strings (`nav.bookOnline`, `serviceDetail.bookButton`, `bookOnline.*`),
because every key needs a Spanish value. They are not shown today. To offer booking in Spanish too, remove the
`/appointments` entry from `SINGLE_LOCALE_PAGES`, add the Spanish SEO text and the `/es/appointments` sitemap entry, and
update the tests that check the page is English only.

## Where Visitors Find It

- **Header:** the "Book Online" nav link, between Services and Contact.
- **Service detail pages:** a "Book Online" button above the "Call Us For an Appointment" button.

Both appear on the English site only.

## Booking URL

`BOOKING_URL` in `src/shared/constants/booking.constants.ts` holds the Microsoft Bookings URL. The iframe and the
"Schedule online" link both use it. To change the calendar, change this constant only.

## Content Security Policy

The production CSP allows the iframe with `frame-src https://bookings.cloud.microsoft` in
`public/staticwebapp.config.json`. If the booking URL moves to another origin, add that origin to `frame-src` too.
`src/shared/constants/booking.constants.test.ts` fails when `frame-src` does not allow the origin of `BOOKING_URL`.

!!! note
    Microsoft Bookings sends `frame-ancestors https:`, so only an HTTPS page can frame it. The calendar loads on the
    deployed site, but it does not load from `pnpm dev` or `pnpm preview` on `http://localhost`. Use the
    "Schedule online" link to check the calendar locally.

## SEO

The page sets an English title, description and keywords, a self-referencing canonical URL, an `en-US` hreflang
alternate only, and breadcrumb JSON-LD (Home > Book Online). `public/sitemap.xml` lists `/appointments` with its
`en-US` alternate only.

## Tests

- `src/features/booking/components/BookingCalendar.test.tsx`: no iframe until the visitor asks, then the iframe and
  the focus move.
- `src/features/booking/pages/BookOnlinePage.test.tsx`: content, the calendar on request, fallback link and SEO.
- `src/i18n/locales.test.ts`, `src/App.test.tsx` and the header, service detail and language switcher tests: the page
  is English only.
- `src/shared/constants/booking.constants.test.ts`: the URL and the CSP `frame-src`.
- `e2e/appointments.spec.ts`: the iframe loads on request under the production CSP, the new-tab link, the links from
  the header and the service pages, and the Spanish site without booking.
- `e2e/privacy.spec.ts`: apart from the analytics, the page contacts no third party until the visitor asks,
  then only Microsoft Bookings.

The e2e suite answers requests to Microsoft Bookings with a local stub page (`stubBookings()` in `e2e/bookings.ts`).
The real page refuses an HTTP parent, and its scripts log console errors that the health checks would count. The
browser still applies the site's CSP to the stubbed frame, so a missing `frame-src` origin fails the suite.

One test loads the real calendar. It runs only against an HTTPS site:

```bash
E2E_BASE_URL=https://www.lariosincometax.com pnpm test:e2e e2e/appointments.spec.ts
```

## Next Steps

- [Services Catalog](services.md): the service pages that link to booking
- [Azure Configuration](../reference/azure-config.md): the full CSP
