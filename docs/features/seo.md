# SEO

Each page writes its own document head when it mounts: title, description, Open Graph and Twitter tags, canonical
URL, hreflang alternates and JSON-LD structured data. The work happens in the browser, so the static tags in
`index.html` are the defaults a crawler sees if it does not run JavaScript.

## Modules

- `src/core/seo/seo.ts` has the functions that write tags into `document.head`. Each one updates an existing tag in
  place, matching on `name` or `property`, so tags are not duplicated.
- `src/core/seo/usePageSeo.ts` exports `usePageSeo(seo)`. It applies the metadata when the page mounts and removes its
  JSON-LD when the page unmounts. Pass a memoized value so the effect runs only when the page changes. Passing `null`
  applies nothing.
- `src/core/seo/localized-urls.ts` builds the URLs for a page in a locale. `getLocalizedUrl(path, locale)` returns the
  absolute URL (`('/services', 'es-MX')` gives `https://www.lariosincometax.com/es/services`). `getAlternateLocales(path)`
  returns the hreflang alternates for the languages the page exists in (both, except English-only `/appointments`).
  `getOgLocale(locale)` returns `en_US` or `es_MX`.
- `src/shared/constants/site.constants.ts` holds `SITE_URL`, the origin used for every absolute URL:
  `https://www.lariosincometax.com`. The hosting redirects the bare domain to `www` with a 301, so canonical, hreflang,
  sitemap and JSON-LD URLs must use `www` too, or they point search engines at a redirect.
  `src/shared/constants/site.constants.test.ts` fails if `index.html` or a file in `public/` uses another origin.

## Localized Metadata

Every page sets its metadata in the language of its URL. On a Spanish page (`/es/...`):

- The title, description and keywords are in Spanish.
- `og:locale` is `es_MX`. English pages use `en_US`.
- The canonical URL and `og:url` are the page's own Spanish URL. Each language version is canonical for itself, so
  search engines index both.
- The hreflang alternates list both languages, on every page except English-only `/appointments`, which lists
  `en-US` only.
- Breadcrumb JSON-LD uses Spanish names (Inicio, Servicios, Contacto) and `/es/` URLs.

The search text is kept in a typed table for each locale, next to the page that uses it:

| Page                 | Table                                                            | Type                                         |
| -------------------- | ---------------------------------------------------------------- | -------------------------------------------- |
| Home                 | `HOME_SEO_TEXT` in `HomePage.tsx`                                | `Record<Locale, SeoText>`                    |
| Services             | `SERVICES_SEO_TEXT` in `ServicesPage.tsx`                        | `Record<Locale, SeoText>`                    |
| Service detail pages | `SERVICE_METADATA` in `ServiceDetailPage.tsx`                    | `Record<ServiceId, Record<Locale, SeoText>>` |
| Privacy policy       | `PRIVACY_SEO_TEXT` in `PrivacyPage.tsx`                          | `Record<Locale, SeoText>`                    |
| Terms and conditions | `TERMS_SEO_TEXT` in `TermsPage.tsx`                              | `Record<Locale, SeoText>`                    |
| Contact              | `getUnitedStatesSeo()` and `getMexicoSeo()` in `ContactPage.tsx` | One function per locale                      |
| Book online          | `getBookOnlineSeo()` in `BookOnlinePage.tsx`                     | English only                                 |

`SeoText` (`src/shared/models/seo.model.ts`) holds a title, a description and keywords. Because each table is a full
`Record`, a missing language or service fails `pnpm typecheck`. Keywords are lists, so they are kept in these tables
rather than in the message catalogs. Breadcrumb names come from the catalogs (`nav.home`, `nav.services`,
`nav.contact`).

Keep each title to 60 characters and each description to 160, in both languages, because search results cut longer
text. Put the service and the city first and the brand last; shorten the brand to "Larios" when the full name does not
fit. Read [Compliance](../guides/compliance.md) before you change this text: immigration pages keep "We are not
attorneys" / "No somos abogados", and no text may suggest an outcome, faster processing or IRS endorsement.

## Using usePageSeo

```tsx
import { useMemo } from 'react';
import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import type { Locale } from '../../../i18n/locales';
import { useLocale } from '../../../i18n/useLocale';
import type { SeoText } from '../../../shared/models/seo.model';

const EXAMPLE_SEO_TEXT: Record<Locale, SeoText> = {
  'en-US': {
    title: 'Example | Larios Income Tax and Immigration',
    description: 'A short summary of this page for search results and link previews.',
    keywords: ['example'],
  },
  'es-MX': {
    title: 'Ejemplo | Larios Income Tax e Inmigración',
    description: 'Un breve resumen de esta página para los resultados de búsqueda.',
    keywords: ['ejemplo'],
  },
};

function getExampleSeo(locale: Locale): PageSeo {
  return {
    metadata: {
      ...EXAMPLE_SEO_TEXT[locale],
      url: getLocalizedUrl('/example', locale),
      locale: getOgLocale(locale),
      alternateLocales: getAlternateLocales('/example'),
    },
  };
}

export function ExamplePage() {
  const locale = useLocale();
  usePageSeo(useMemo(() => getExampleSeo(locale), [locale]));

  return <h1>Example</h1>;
}
```

## What Gets Set

| Head element                      | Source                                      |
| --------------------------------- | ------------------------------------------- |
| `<title>`, `title`, `description` | `metadata.title`, `metadata.description`    |
| `keywords`                        | `metadata.keywords`, when given             |
| `og:*` and `twitter:*`            | `metadata`; `og:locale` defaults to `en_US` |
| `<link rel="canonical">`          | `metadata.url`                              |
| `<link rel="alternate" hreflang>` | `metadata.alternateLocales`                 |
| `geo.*` and `ICBM`                | `geo`, optional (used by the contact page)  |
| JSON-LD (`#seo-structured-data`)  | `structuredData`, published as one `@graph` |

Schema builders live in `src/shared/constants/seo-schema.constants.ts`: `getOrganizationSchema`,
`getUSLocalBusinessSchema`, `getMexicoLocalBusinessSchema`, `getWebSiteSchema`, `getServicesListSchema`,
`getServiceSchema` and `getBreadcrumbSchema`.

## Share Image

Link previews on Facebook, WhatsApp and X use `public/assets/images/og-image.jpg` for `og:image` and `twitter:image`,
on every page, in every language. Keep it a 1200x630 JPEG, because social crawlers do not reliably support AVIF.
Its text must follow the [Compliance](../guides/compliance.md) guide.

## Sitemap and Robots

`public/sitemap.xml` lists every page in English and in Spanish: `/`, `/services`, the nine `/services/<id>` pages,
`/contact`, `/privacy` and `/terms`, and the `/es/` version of each. Every `<url>` entry has two `xhtml:link` hreflang
alternates (`en-US` and `es-MX`), the same ones the page sets in its head. The file is maintained by hand.
`src/core/seo/sitemap.test.ts` builds the expected list from the routes and `BUSINESS_SERVICES`, so `pnpm test` fails
if a page is missing, a URL does not exist, or an alternate is wrong.

`robots.txt` allows crawling and points to the sitemap. The dev site is kept out of search results by the `noindex`
header described in [Azure Configuration](../reference/azure-config.md).

## Tests

- Each page's unit test (`HomePage.test.tsx`, `ServicesPage.test.tsx`, `ServiceDetailPage.test.tsx`,
  `ContactPage.test.tsx`) renders the page in both languages and checks the title, canonical, `og:url`, `og:locale`,
  hreflang alternates and breadcrumbs. `src/test/head.ts` reads these back from `document.head`.
- `src/core/seo/seo-length.test.ts` renders every page in each of its languages and fails when a title is longer
  than 60 characters or a description longer than 160. It checks the static `index.html` too.
- `src/core/seo/seo-images.test.ts` checks that every local image in `index.html` and in each page's SEO tags and
  JSON-LD exists in `public/`.
- `e2e/seo.spec.ts` checks every page in the built site: each page is canonical for itself, English pages have
  `og:locale` `en_US`, Spanish pages have `es_MX`, and Spanish breadcrumbs point to `/es/` URLs.

!!! note
    The app is rendered in the browser and not pre-rendered. Crawlers that do not execute JavaScript see only the
    static `index.html` tags, which describe the home page, for every URL.

## Next Steps

- [Services Catalog](services.md): where service SEO metadata is defined
- [Contact Page](contact.md): the office-specific SEO for the contact page
