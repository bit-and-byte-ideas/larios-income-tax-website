# Web Analytics

The site uses Cloudflare Web Analytics to count visits and measure page speed. The results are in the Cloudflare
dashboard, under Web Analytics.

## Snippet

The snippet is at the end of `<body>` in `index.html`, so it covers every page in both languages. Its `token` identifies
the site in Cloudflare. The token is public, not a secret.

The script follows client-side navigation by itself, so the React code does not report page views.

## What It Collects

Cloudflare reports the page, referrer, country, browser, operating system, device type and load times. It does not log
query strings. Cloudflare states that it uses no cookies or browser storage and does not fingerprint visitors.

The privacy policy (`src/features/privacy/privacy-policy.content.ts`) describes this in both languages. Update it if the
tool or its settings change. See [Compliance](../guides/compliance.md).

## Content Security Policy

`public/staticwebapp.config.json` allows two addresses:

| Directive     | Address                                                | Use                    |
| ------------- | ------------------------------------------------------ | ---------------------- |
| `script-src`  | `https://static.cloudflareinsights.com/beacon.min.js`  | Loads the script       |
| `connect-src` | `https://cloudflareinsights.com`                       | Receives the page data |

## Local, Dev and Preview Sites

Every environment ships the same build, so the script also loads outside production. Cloudflare accepts data only from
hostnames that end with the domain set for the site in its dashboard. On other hosts, the browser console can show a
CORS error from `cloudflareinsights.com`. It does not affect the site.

## Tests

- `src/core/analytics.test.ts`: the snippet has a token and the Content Security Policy allows it.
- `e2e/privacy.spec.ts`: Cloudflare is the only third party a page contacts by itself, and no page sets cookies.
- `e2e/test.ts`: replaces the script with a stub, so test visits are never counted.

## Next Steps

- [Azure Configuration](../reference/azure-config.md): the full Content Security Policy
- [Compliance](../guides/compliance.md): rules for adding a third party
