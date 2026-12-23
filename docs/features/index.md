# Features

This page lists what the site offers visitors, page by page. Every page exists in English and in Spanish, except
book online, which is English only.

## Pages

| Page           | English URL      | Spanish URL        | Notes                                             |
| -------------- | ---------------- | ------------------ | ------------------------------------------------- |
| Home           | `/`              | `/es/`             | Hero, featured services, contact section          |
| Services       | `/services`      | `/es/services`     | All services as cards with brief descriptions     |
| Service detail | `/services/:id`  | `/es/services/:id` | Full description; one page per service            |
| Book online    | `/appointments`  | none               | San Diego Microsoft Bookings calendar             |
| Contact        | `/contact`       | `/es/contact`      | Office, phone, map; the office follows the locale |
| Privacy policy | `/privacy`       | `/es/privacy`      | Linked from the footer and the contact page       |
| Terms          | `/terms`         | `/es/terms`        | Terms and conditions; linked from the footer      |
| Not found      | any unknown path | any unknown path   | "Page not found" inside the normal layout         |

## Shared Behavior

- **Header:** navigation to Home, Services, Book Online (English only) and Contact, social links, and the US and
  Mexico flag buttons that switch language. See [Internationalization](../architecture/i18n.md).
- **Footer:** company name, both offices, WhatsApp contact, the immigration disclosure, and the privacy policy and
  terms links.
- **Scroll reset:** every navigation scrolls to the top of the page.
- **Booking:** the English-only appointments page embeds the San Diego office's Microsoft Bookings calendar. See
  [Online Booking](booking.md).

## Feature Details

- [Services Catalog](services.md): the nine services, their data and how they are displayed
- [Online Booking](booking.md): the embedded booking calendar and its CSP
- [Contact Page](contact.md): the office and map shown in each language
- [SEO](seo.md): titles, descriptions, hreflang and structured data for each page
- [Web Analytics](analytics.md): the Cloudflare snippet, what it collects and its CSP
- [Styling and Themes](themes.md): the design tokens and the three color palettes

## Next Steps

- [Adding a Service](../guides/adding-services.md): add a new entry to the catalog
- [Adding Translations](../guides/adding-translations.md): change or add text in either language
