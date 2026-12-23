import { test, expect } from '@playwright/test';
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
