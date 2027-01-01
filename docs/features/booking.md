# Online Booking

Visitors book appointments on the appointments page, which embeds an office's Microsoft Bookings calendar. The office
follows the language, as on the contact page:

| Language | URL                | Office    |
| -------- | ------------------ | --------- |
| English  | `/appointments`    | San Diego |
| Spanish  | `/es/appointments` | Tijuana   |

## Page

The page is `src/features/booking/pages/BookOnlinePage.tsx`. It shows:

- a heading and a short introduction, which says which office the appointments are at
- the Microsoft Bookings calendar in an iframe, loaded only after the visitor selects **Show booking calendar**
  (`src/features/booking/components/BookingCalendar.tsx`)
- a "Schedule online" link that opens the same calendar in a new tab, for visitors who have trouble with the
  embedded calendar

The calendar's own text, such as the service name, comes from Microsoft Bookings, not from the site's message catalogs.
Change it in Microsoft Bookings.

## Loading on Request

Microsoft receives the visitor's IP address and may set cookies when the calendar loads. The compliance rules say a
third party loads only after the visitor asks for it (see [Compliance](../guides/compliance.md)), so the page first
shows a short notice and a **Show booking calendar** button, like the contact page's map. Selecting the button loads
the iframe and moves focus to it. The choice is not stored: it lasts for the visit to the page.
Switching language shows the other office's page, which asks again.

The privacy policy (`src/features/privacy/privacy-policy.content.ts`) describes the calendar in both languages: when
it loads, what Microsoft receives, and that the details a visitor enters to book reach the business through Microsoft
Bookings. Update it if the booking tool or its behavior changes.

## Where Visitors Find It

- **Header:** the "Book Online" ("Reservar en Línea") nav link, between Services and Contact.
- **Service detail pages:** a "Book Online" button above the "Call Us For an Appointment" button.

Both link to the appointments page in the current language. The language switcher moves between the two pages.

## Booking URLs

`BOOKING_URLS` in `src/shared/constants/booking.constants.ts` holds the Microsoft Bookings URL for each locale. The
iframe and the "Schedule online" link both use it. To change a calendar, change this constant only.

## Content Security Policy

The production CSP allows the iframe with `frame-src https://bookings.cloud.microsoft` in
`public/staticwebapp.config.json`. If a booking URL moves to another origin, add that origin to `frame-src` too.
`src/shared/constants/booking.constants.test.ts` fails when `frame-src` does not allow the origin of a URL in
`BOOKING_URLS`.

!!! note
    Microsoft Bookings sends `frame-ancestors https:`, so only an HTTPS page can frame it. The calendar loads on the
    deployed site, but it does not load from `pnpm dev` or `pnpm preview` on `http://localhost`. Use the
    "Schedule online" link to check the calendar locally.

## SEO

Each page sets its title, description and keywords in its own language (`BOOK_ONLINE_SEO_TEXT` in `BookOnlinePage.tsx`),
a self-referencing canonical URL, both hreflang alternates, and breadcrumb JSON-LD (Home > Book Online).
`public/sitemap.xml` lists both URLs.

## Tests

- `src/features/booking/components/BookingCalendar.test.tsx`: no iframe until the visitor asks, then the iframe and
  the focus move.
- `src/features/booking/pages/BookOnlinePage.test.tsx`: content, the calendar on request, fallback link and SEO in
  both languages.
- `src/App.test.tsx`: both routes, and switching language asks again before showing the other office's calendar.
- `src/shared/constants/booking.constants.test.ts`: the URL of each office and the CSP `frame-src`.
- `e2e/appointments.spec.ts`: for each office, the iframe loads on request under the production CSP, the new-tab
  link, and the links from the header and the service pages.
- `e2e/privacy.spec.ts`: apart from the analytics, the page contacts no third party until the visitor asks,
  then only Microsoft Bookings.

The e2e suite answers requests to Microsoft Bookings with a local stub page (`stubBookings()` in `e2e/bookings.ts`).
The real page refuses an HTTP parent, and its scripts log console errors that the health checks would count. The
browser still applies the site's CSP to the stubbed frame, so a missing `frame-src` origin fails the suite.

One test for each office loads the real calendar. They run only against an HTTPS site:

```bash
E2E_BASE_URL=https://www.lariosincometax.com pnpm test:e2e e2e/appointments.spec.ts
```

## Next Steps

- [Services Catalog](services.md): the service pages that link to booking
- [Azure Configuration](../reference/azure-config.md): the full CSP
