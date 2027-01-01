import type { Page } from '@playwright/test';

/** The Microsoft Bookings pages the appointments pages embed (see booking.constants.ts). */
export const SAN_DIEGO_BOOKING_URL =
  'https://bookings.cloud.microsoft/book/LariosIncomeTaxImmigrationSanDiego@lariosincometax.com/?ismsaljsauthenabled';
export const TIJUANA_BOOKING_URL =
  'https://bookings.cloud.microsoft/book/LariosIncomeTaxImmigrationTijuana@lariosincometax.com/?ismsaljsauthenabled';
export const BOOKING_ORIGIN = 'https://bookings.cloud.microsoft';

/** Text the stub frame shows, so a test can tell the iframe loaded. */
export const BOOKINGS_STUB_TEXT = 'Microsoft Bookings stub';

/**
 * Answers every request to Microsoft Bookings with a small local page, in this tab and in any
 * tab it opens.
 *
 * The real page only allows HTTPS parents (`frame-ancestors https:`), so it refuses to load
 * inside `vite preview` on http://localhost, and its own scripts log console errors the
 * health checks would count. The browser still applies the site's CSP `frame-src` to the
 * stubbed frame, so a missing origin still fails the tests.
 */
export async function stubBookings(page: Page) {
  await page.context().route(`${BOOKING_ORIGIN}/**`, route =>
    route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><html><head><title>Bookings</title></head><body><p>${BOOKINGS_STUB_TEXT}</p></body></html>`,
    }),
  );
}
