# Services Catalog

The services catalog in `src/shared/constants/services.constants.ts` is the single source of truth for the services the
business offers. The text for each service lives in the message catalogs, so every service is available in both
languages.

## Services

| Service                       | ID                     | Duration    | Featured on home |
| ----------------------------- | ---------------------- | ----------- | ---------------- |
| Tax Preparation               | `tax-preparation`      | 45 min      | Yes              |
| Immigration Services          | `immigration-services` | 45 min      | Yes              |
| Translations                  | `translations`         | 45 min      | Yes              |
| E-File & Refund Advance Loans | `e-file-rapid-refund`  | 45 min      | No               |
| Dual Citizenship              | `dual-citizenship`     | 45 min      | No               |
| U.S. Citizenship              | `us-citizenship`       | 45 min      | No               |
| Global Entry/Sentri           | `global-entry-sentri`  | 45 min      | No               |
| ITINs                         | `itins`                | 45 min      | No               |
| Tourist Visas                 | `tourist-visas`        | 45 min      | No               |

Durations are shown in English here. Every service carries the consultation label "Free Consultation"
(`services.freeConsultation`). The id `e-file-rapid-refund` is older than its title; it stays so that existing links work.

## Data Model

Each entry in `BUSINESS_SERVICES` holds only what is not text:

| Field           | Purpose                                                                              |
| --------------- | ------------------------------------------------------------------------------------ |
| `id`            | Kebab-case identifier. It is also the URL segment and the key prefix.                |
| `image`         | Path under `public/`, for example `/assets/images/tax-preparation.avif`.             |
| `imagePosition` | CSS `object-position` for the wide crop on the services list, for example `50% 25%`. |
| `duration`      | A duration key, such as `services.duration.45min`.                                   |
| `featured`      | `true` shows the service on the home page.                                           |
| `immigration`   | Optional. `true` shows the "not attorneys" disclosure on the page.                   |

The text comes from four message keys per service: `services.<id>.title`, `services.<id>.imageAlt` (image description,
detail page), `services.<id>.brief` (services list) and `services.<id>.description` (detail page). The helpers resolve
everything into the `Service` model (`src/shared/models/service.model.ts`) for one locale:

```typescript
import { getAllServices, getFeaturedServices, getServiceById } from './services.constants';

getAllServices('es-MX'); // all nine services with Spanish text
getFeaturedServices('en-US'); // tax-preparation, immigration-services, translations
getServiceById('itins', 'es-MX'); // one service, or undefined when the id is unknown
```

The `id` type is derived from the English message keys. A new `id` therefore fails `pnpm typecheck` until its keys exist.

## Where Services Appear

- **Home:** `getFeaturedServices(locale)`, showing the three featured services.
- **Services page:** `getAllServices(locale)`, as a grid of cards: two columns above 1024px, one column at 1024px and below.
- **Service detail page:** `getServiceById(id, locale)`, with the full description under "About This Service".
  An unknown id shows an error message.

## Images

Every service has its own image, `public/assets/images/<id>.avif`: AVIF, 1536 × 1024, the same file for both languages.
Next to it are two smaller copies, `<id>-384.avif` and `<id>-768.avif`, made with `scripts/make-image-variants.sh`.
Every `<img>` lists all three in `srcset` with a `sizes` that matches its layout, so the browser downloads the copy
closest to the size it shows. The `width` and `height` attributes (`SERVICE_IMAGE_SIZE`) reserve the image's space
before it loads, so the page does not jump.

- **Home and detail pages** crop the image to 4:3 from the center.
- **Services page** crops it to a wide strip. `imagePosition` keeps faces and other subjects in frame.
- **Alternative text:** the detail page uses `services.<id>.imageAlt`. The cards use an empty `alt`, because the link
  already names the service.

The images are AI-generated illustrations. The people are not staff or customers, and the documents are not official
forms, so do not present them as such. The home page, the services page and each detail page show the `AiImageNotice`
statement next to the images. See [Compliance](../guides/compliance.md). The home page hero has its own file,
`hero-background.avif`.

## SEO Metadata

Each service detail page has its own `<title>`, description and keywords in each language, from the
`SERVICE_METADATA` record in `src/features/services/pages/ServiceDetailPage.tsx`. The record is typed
`Record<ServiceId, Record<Locale, SeoText>>`, so a service without English and Spanish SEO text fails
`pnpm typecheck`.

The Spanish page (`/es/services/<id>`) has Spanish metadata, `og:locale` `es_MX`, its own URL as the canonical, and
breadcrumb JSON-LD with `/es/` URLs. See [SEO](seo.md) for the details.

## Online Booking

Each service detail page has a "Book Online" button that opens the appointments page in the current language, above the
"Call Us For an Appointment" button. See [Online Booking](booking.md).

## Next Steps

- [Adding a Service](../guides/adding-services.md): the full checklist for a new entry
- [Contact Page](contact.md): where visitors go after reading about a service
