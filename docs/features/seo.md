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
- `src/shared/constants/site.constants.ts` holds `SITE_URL`, the origin used for every absolute URL.

## Using usePageSeo

```tsx
import { useMemo } from 'react';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import { SITE_URL } from '../../../shared/constants/site.constants';

export function ExamplePage() {
  const seo = useMemo<PageSeo>(
    () => ({
      metadata: {
        title: 'Example | Larios Income Tax and Immigration',
        description: 'A short summary of this page for search results and link previews.',
        url: `${SITE_URL}/example`,
        alternateLocales: [
          { hreflang: 'en-US', href: `${SITE_URL}/example` },
          { hreflang: 'es-MX', href: `${SITE_URL}/es/example` },
        ],
      },
    }),
    [],
  );
  usePageSeo(seo);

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

## Sitemap and Robots

`public/sitemap.xml` and `public/robots.txt` are maintained by hand. When a page is added, add its English and Spanish
URLs to the sitemap. `robots.txt` allows crawling. The dev site is kept out of search results by the `noindex` header
described in [Azure Configuration](../reference/azure-config.md).

!!! warning
    Localized SEO is incomplete. Only the contact page sets Spanish metadata and a Spanish canonical URL. On the Spanish
    home, services and service detail pages, the title, description and canonical URL are the English ones, so a
    Spanish URL can point search engines at the English page. Fixing this means passing the locale into `getHomeSeo`,
    `getServicesSeo` and `getServiceSeoConfig`, and using the locale's URL as the canonical.

!!! note
    The app is rendered in the browser and not pre-rendered. Crawlers that do not execute JavaScript see only the
    static `index.html` tags, which describe the home page, for every URL.

## Next Steps

- [Services Catalog](services.md): where service SEO metadata is defined
- [Contact Page](contact.md): the localized SEO for the contact page
