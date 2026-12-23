# Azure Configuration

`public/staticwebapp.config.json` controls headers, caching, routing and error pages for Azure Static Web Apps. The file
is copied into `dist/` at build time. `vite.config.ts` reads the same `globalHeaders`, so `pnpm preview` and the
end-to-end suite run with the production policy.

## Routing

| Setting                | Value                                                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `navigationFallback`   | Rewrites requests to `/index.html`, so the React router handles every page URL                                                  |
| Excluded from fallback | `/assets/*` and requests for static file types: css, js, json, xml, txt, ico, png, jpg, jpeg, gif, svg, avif, webp, woff, woff2 |

Because of the fallback, `/es/services` and every other page URL load the same app shell, and the router picks the page.

## Caching

| Route                           | Header                                                                |
| ------------------------------- | --------------------------------------------------------------------- |
| `/assets/*.{js,css,woff2,woff}` | `Cache-Control: public, max-age=31536000, immutable`                  |
| `/assets/images/*`              | `Cache-Control: public, max-age=604800, stale-while-revalidate=86400` |
| `/favicon.ico`                  | `Cache-Control: public, max-age=604800, stale-while-revalidate=86400` |

Vite gives built JS and CSS files content hashes in their names, so a cached copy never goes stale. Images and the
favicon keep the same name when they change, so they are cached for a week rather than a year: a replaced image
reaches every visitor within a week. To publish a changed image sooner, save it under a new name.

## MIME Types

Azure Static Web Apps does not know `.avif` and would send AVIF images as `application/octet-stream`. `mimeTypes` maps
`.avif` to `image/avif`.

## Security Headers

These headers are sent on every response (`globalHeaders`):

| Header                         | Value                                          |
| ------------------------------ | ---------------------------------------------- |
| `X-Frame-Options`              | `DENY`                                         |
| `X-Content-Type-Options`       | `nosniff`                                      |
| `Referrer-Policy`              | `strict-origin-when-cross-origin`              |
| `Permissions-Policy`           | `camera=(), microphone=(), geolocation=()`     |
| `Strict-Transport-Security`    | `max-age=31536000; includeSubDomains; preload` |
| `Cross-Origin-Opener-Policy`   | `same-origin`                                  |
| `Cross-Origin-Resource-Policy` | `same-origin`                                  |

`/assets/images/*` overrides `Cross-Origin-Resource-Policy` with `cross-origin`, so other sites can show the
link-preview image and the logo that the structured data points to.

`Cross-Origin-Embedder-Policy` is not set: it would block the Google Maps and Microsoft Bookings frames, which do not
opt in to it.

### Content Security Policy

| Directive         | Value                                                        | Effect                                                         |
| ----------------- | ------------------------------------------------------------ | -------------------------------------------------------------- |
| `default-src`     | `'self'`                                                     | Same-origin by default                                         |
| `script-src`      | `'self' https://static.cloudflareinsights.com/beacon.min.js` | No inline scripts; Cloudflare Web Analytics script             |
| `style-src`       | `'self'`                                                     | No inline stylesheets                                          |
| `img-src`         | `'self' data:`                                               | Same-origin images and data URIs                               |
| `font-src`        | `'self'`                                                     | Self-hosted Roboto only                                        |
| `connect-src`     | `'self' https://cloudflareinsights.com`                      | Same-origin requests, and analytics data to Cloudflare         |
| `frame-src`       | `https://www.google.com https://bookings.cloud.microsoft`    | Opt-in Google Maps (contact), Microsoft Bookings (book online) |
| `object-src`      | `'none'`                                                     | No plugins                                                     |
| `base-uri`        | `'self'`                                                     | Restricts `<base>`                                             |
| `frame-ancestors` | `'none'`                                                     | The site cannot be framed                                      |
| `form-action`     | `'self'`                                                     | Forms can post only to the same origin                         |

Add a third-party origin only on purpose. Extend the matching directive (`script-src`, `connect-src`, `img-src` or
`frame-src`) and list the exact origin. Then check the browser console for violations with `pnpm build && pnpm preview`.

## Error Pages

| Request                                               | Response                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| An unknown page URL, such as `/no-such-page`          | Served through the fallback as `index.html`, which renders the app's "Page not found" view |
| A missing file, such as `/assets/images/missing.avif` | `responseOverrides` returns `public/404.html` with status 404                              |

Unknown page URLs come back with the fallback's HTTP status, not 404. Search engines may treat them as valid pages. See
the note in [SEO](../features/seo.md).

## Dev and Preview Deployments

`scripts/add-noindex-header.mjs` runs only in the dev and preview deploys. It adds `X-Robots-Tag: noindex, nofollow` to
`dist/staticwebapp.config.json`, so those sites are not indexed. Prod ships the same build without that header.

## Next Steps

- [CI and Deployment](../guides/ci-cd.md): the workflows that upload `dist/`
- [Azure Deployment](../guides/azure-deployment.md): setting up the environments
