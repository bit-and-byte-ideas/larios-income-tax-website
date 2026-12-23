import { test, expect } from '@playwright/test';

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('renders without error', async ({ page }) => {
    await expect(page.locator('body')).not.toContainText('404');
    await expect(page.locator('body')).not.toContainText('Error');
    await expect(page.locator('#root')).toBeVisible();
  });

  test('has a call button with tel: href', async ({ page }) => {
    const callLink = page.locator('a[href^="tel:"]').first();
    await expect(callLink).toBeVisible();
    const href = await callLink.getAttribute('href');
    expect(href).toMatch(/^tel:/);
  });

  test('loads Google Maps only after the visitor selects "Show map"', async ({ page }) => {
    await expect(page.locator('iframe')).toHaveCount(0);
    await page.getByRole('button', { name: 'Show map' }).click();
    await expect(page.locator('.office-map iframe')).toHaveAttribute(
      'src',
      /^https:\/\/www\.google\.com\/maps\/embed/,
    );
  });
});
