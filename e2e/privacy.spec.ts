import { test, expect, ANALYTICS_ORIGINS } from './test';
import { BOOKING_ORIGIN, BOOKINGS_STUB_TEXT, stubBookings } from './bookings';
import { ALL_PATHS } from './routes';

/** The privacy policy says the site sets no cookies and contacts only Cloudflare Web Analytics by itself. */
test.describe('Privacy', () => {
  for (const path of ALL_PATHS) {
    test(`${path} sets no cookies or storage and contacts only the analytics`, async ({
      page,
      context,
    }) => {
      const thirdParty = new Set<string>();
      let siteOrigin = '';
      page.on('request', request => {
        const url = new URL(request.url());
        siteOrigin ||= url.origin;
        if (url.protocol.startsWith('http') && url.origin !== siteOrigin) {
          thirdParty.add(url.origin);
        }
      });
      await page.goto(path);
      await page.locator('footer').scrollIntoViewIfNeeded();
      await page.waitForLoadState('networkidle');

      expect([...thirdParty].sort()).toEqual(ANALYTICS_ORIGINS);
      expect(await context.cookies()).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
    });
  }

  for (const [path, button] of [
    ['/appointments', 'Show booking calendar'],
    ['/es/appointments', 'Mostrar calendario de citas'],
  ] as const) {
    test(`${path} contacts only Microsoft Bookings, after the visitor asks`, async ({ page }) => {
      await stubBookings(page);
      const origins = new Set<string>();
      page.on('request', request => origins.add(new URL(request.url()).origin));
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const expected = [new URL(page.url()).origin, ...ANALYTICS_ORIGINS];
      expect([...origins].filter(origin => !expected.includes(origin))).toEqual([]);

      await page.getByRole('button', { name: button }).click();
      await expect(page.frameLocator('iframe.booking-frame').getByText(BOOKINGS_STUB_TEXT)).toBeVisible();
      expect([...origins].filter(origin => !expected.includes(origin))).toEqual([BOOKING_ORIGIN]);
    });
  }

  test('the footer link opens the policy in each language', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Privacy Policy' }).click();
    await expect(page).toHaveURL(/\/privacy$/);
    await expect(page.locator('h1')).toHaveText('Privacy Policy');

    await page.getByRole('button', { name: 'Switch to Español' }).click();
    await expect(page).toHaveURL(/\/es\/privacy$/);
    await expect(page.locator('h1')).toHaveText('Aviso de Privacidad');
  });
});
