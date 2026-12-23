# Contact Page

The contact page shows one office, chosen by the page's locale. English visitors see the San Diego office, and Spanish
visitors see the Tijuana office. There is no URL parameter and no office picker.

## Offices by Locale

| Locale | Office                    | Address                                                             | Phone          |
| ------ | ------------------------- | ------------------------------------------------------------------- | -------------- |
| en-US  | United States (San Diego) | 3317 El Cajon Blvd, San Diego, CA 92104, United States              | (619) 972-3350 |
| es-MX  | Mexico (Tijuana)          | Av. Las Plazas No. 17101-1, Fracc. Rinconada de Otay, Tijuana, B.C. | (619) 949-8007 |

The business details come from `BUSINESS_INFO` in `src/shared/constants/business-info.constants.ts`. Changing an address
or phone number there updates the contact page, the footer and the structured data.

## How the Office Is Chosen

`getLocationData(locale)` in `src/features/contact/location-data.ts` returns the office for the locale. The page calls it
with the locale from `useLocale()`.

The same page also sets its SEO for the locale. The English contact page has a San Diego title, description and LocalBusiness
schema. The Spanish page has a Tijuana title, description and schema, `og:locale` `es_MX`, and `/es/contact` as its
canonical URL. On both pages the hreflang links point to `/contact` and `/es/contact`.

## Map

The page can show a Google Maps iframe for the office. Google receives the visitor's IP address and may set cookies, so
the map loads only after the visitor selects **Show map** (`OfficeMap`). The choice is not stored. A link also opens the
office in Google Maps in a new tab.

The embed URL is passed through `getSafeMapSrc()`, which allows only `https://www.google.com` URLs. Any other URL
becomes `about:blank`. The production CSP's `frame-src` allows that origin and Microsoft Bookings (for the [booking
page](booking.md)) only, so a new map provider needs a deliberate CSP change in `public/staticwebapp.config.json`.

## Privacy Notice

A short notice next to the contact details says how the business uses the information and links to the privacy policy.
See [Compliance](../guides/compliance.md).

## Next Steps

- [Internationalization](../architecture/i18n.md): how the locale is determined
- [SEO](seo.md): the metadata the contact page sets
