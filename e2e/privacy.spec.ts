import { test, expect } from '@playwright/test';
import { BOOKING_ORIGIN, BOOKINGS_STUB_TEXT, stubBookings } from './bookings';
import { ALL_PATHS } from './routes';

/** The privacy policy says the site sets no cookies and contacts no third party by itself. */
test.describe('Privacy', () => {
  for (const path of ALL_PATHS) {
    test(`${path} sets no cookies or storage and contacts no third party`, async ({
      page,
      context,
    }) => {
      const thirdParty: string[] = [];
      let siteOrigin = '';
      page.on('request', request => {
        const url = new URL(request.url());
        siteOrigin ||= url.origin;
        if (url.protocol.startsWith('http') && url.origin !== siteOrigin) {
          thirdParty.push(request.url());
        }
      });
      await page.goto(path);
      await page.locator('footer').scrollIntoViewIfNeeded();
      await page.waitForLoadState('networkidle');

      expect(thirdParty).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
    });
  }

  test('the booking calendar contacts only Microsoft Bookings, after the visitor asks', async ({
    page,
  }) => {
    await stubBookings(page);
    const origins = new Set<string>();
    page.on('request', request => origins.add(new URL(request.url()).origin));
    await page.goto('/appointments');
    await page.waitForLoadState('networkidle');
    const siteOrigin = new URL(page.url()).origin;
    expect([...origins].filter(origin => origin !== siteOrigin)).toEqual([]);

    await page.getByRole('button', { name: 'Show booking calendar' }).click();
    await expect(page.frameLocator('iframe.booking-frame').getByText(BOOKINGS_STUB_TEXT)).toBeVisible();
    expect([...origins].filter(origin => origin !== siteOrigin)).toEqual([BOOKING_ORIGIN]);
  });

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
