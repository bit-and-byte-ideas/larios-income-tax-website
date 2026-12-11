import { test, expect } from '@playwright/test';
import { ALL_PATHS } from './routes';

const SITE = 'https://lariosincometax.com';

test.describe('SEO', () => {
  for (const path of ALL_PATHS) {
    test(`${path} has a title, description, canonical, hreflang and JSON-LD`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(/.{20,}/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new RegExp(`^${SITE}/`),
      );
      await expect(page.locator('link[rel="alternate"][hreflang="en-US"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="es-MX"]')).toHaveCount(1);

      const blocks = page.locator('script[type="application/ld+json"]');
      await expect(blocks).toHaveCount(1);
      const data = JSON.parse((await blocks.textContent()) ?? '');
      expect(data['@context']).toBe('https://schema.org');
    });
  }

  test('page metadata changes on client-side navigation', async ({ page }) => {
    await page.goto('/');
    const homeTitle = await page.title();
    await page.locator('nav.main-nav a', { hasText: 'Contact' }).click();
    await expect(page).not.toHaveTitle(homeTitle);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/contact`);
  });

  test('the Spanish contact page has Spanish metadata', async ({ page }) => {
    await page.goto('/es/contact');
    await expect(page).toHaveTitle(/Contáctenos Tijuana/);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_MX');
  });
});
