/**
 * Public origin of the production site, used for canonical, hreflang, sitemap and JSON-LD URLs.
 *
 * `www` is the canonical host: the hosting redirects `https://lariosincometax.com` to it with a 301, so a URL without
 * `www` would point search engines at a redirect. Change this only together with that redirect, which lives in
 * `bit-and-byte-ideas/platform-foundation`.
 */
export const SITE_URL = 'https://www.lariosincometax.com';
