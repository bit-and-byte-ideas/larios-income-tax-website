import { test as base } from '@playwright/test';

export { expect, type Page } from '@playwright/test';

/** Where the Cloudflare Web Analytics script loads from, and where it sends its data. */
export const ANALYTICS_ORIGINS = [
  'https://cloudflareinsights.com',
  'https://static.cloudflareinsights.com',
];

/**
 * The Playwright `test` with Cloudflare Web Analytics stubbed. Import it in every spec.
 *
 * Test visits must not count as real ones when the suite runs against a deployed site, and
 * Cloudflare rejects data from localhost, which the health checks would report as an error.
 * The stub script sends one request like the real one, so the browser still applies the
 * site's CSP `script-src` and `connect-src`, and a missing origin still fails the tests.
 */
export const test = base.extend<{ stubAnalytics: void }>({
  stubAnalytics: [
    async ({ context }, use) => {
      await context.route('https://static.cloudflareinsights.com/**', route =>
        route.fulfill({
          contentType: 'text/javascript',
          headers: { 'access-control-allow-origin': '*' },
          body: `fetch('https://cloudflareinsights.com/cdn-cgi/rum', { method: 'POST', body: '{}' });`,
        }),
      );
      await context.route('https://cloudflareinsights.com/**', route =>
        route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*' } }),
      );
      await use();
    },
    { auto: true },
  ],
});
