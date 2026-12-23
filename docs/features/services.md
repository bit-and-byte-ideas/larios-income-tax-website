# Services Catalog

The services catalog in `src/shared/constants/services.constants.ts` is the single source of truth for the services the
business offers. The text for each service lives in the message catalogs, so every service is available in both
languages.

## Services

| Service                       | ID                     | Duration    | Featured on home |
| ----------------------------- | ---------------------- | ----------- | ---------------- |
| Tax Preparation               | `tax-preparation`      | 50 min      | Yes              |
| Immigration Services          | `immigration-services` | 50 min      | Yes              |
| Translations                  | `translations`         | 1 hr 50 min | Yes              |
| E-File & Refund Advance Loans | `e-file-rapid-refund`  | 30 min      | No               |
| Dual Citizenship              | `dual-citizenship`     | 1 hr        | No               |
| U.S. Citizenship              | `us-citizenship`       | 1 hr        | No               |
| Global Entry/Sentri           | `global-entry-sentri`  | 45 min      | No               |
| ITINs                         | `itins`                | 40 min      | No               |
| Tourist Visas                 | `tourist-visas`        | 45 min      | No               |

Durations are shown in English here. Every service carries the consultation label "Free Consultation"
(`services.freeConsultation`). The id `e-file-rapid-refund` is older than its title; it stays so that existing links work.

## Data Model

Each entry in `BUSINESS_SERVICES` holds only what is not text:

| Field         | Purpose                                                                  |
| ------------- | ------------------------------------------------------------------------ |
| `id`          | Kebab-case identifier. It is also the URL segment and the key prefix.    |
| `image`       | Path under `public/`, for example `/assets/images/tax-preparation.avif`. |
| `duration`    | A duration key, such as `services.duration.50min`.                       |
| `featured`    | `true` shows the service on the home page.                               |
| `immigration` | Optional. `true` shows the "not attorneys" disclosure on the page.       |

The text comes from three message keys per service: `services.<id>.title`, `services.<id>.brief` (services list) and
`services.<id>.description` (detail page). The helpers resolve everything into the `Service` model
(`src/shared/models/service.model.ts`) for one locale:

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

Most services use their own image. Services without one use the logo placeholder,
`/assets/images/larios_tax_logo_transparent.avif`. Files live in `public/assets/images/`.

!!! note
    The translations image is named `transaltion-services.avif`. The misspelling is in the file name and in the
    catalog entry. Rename both together if you fix it.

## SEO Metadata

Each service detail page has its own `<title>`, description and keywords in each language, from the
`SERVICE_METADATA` record in `src/features/services/pages/ServiceDetailPage.tsx`. The record is typed
`Record<ServiceId, Record<Locale, SeoText>>`, so a service without English and Spanish SEO text fails
`pnpm typecheck`.

The Spanish page (`/es/services/<id>`) has Spanish metadata, `og:locale` `es_MX`, its own URL as the canonical, and
breadcrumb JSON-LD with `/es/` URLs. See [SEO](seo.md) for the details.

## Online Booking

On the English site, each service detail page has a "Book Online" button that opens the appointments page, above the
"Call Us For an Appointment" button. Spanish service pages show the call button only, because booking is for the San
Diego office. See [Online Booking](booking.md).

## Next Steps

- [Adding a Service](../guides/adding-services.md): the full checklist for a new entry
- [Contact Page](contact.md): where visitors go after reading about a service
