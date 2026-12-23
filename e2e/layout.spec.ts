import { test, expect } from './test';

test.describe('Footer', () => {
  test('shows both offices with working contact links', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer.site-footer');
    await expect(footer.locator('.footer-location-title')).toHaveText(['United States', 'Mexico']);
    await expect(footer.locator('a[href="mailto:lariosincometax@gmail.com"]')).toBeVisible();
    await expect(footer.locator('a[href="mailto:alianzalatina18@gmail.com"]')).toBeVisible();
    await expect(footer.locator('a[href^="tel:"]').first()).toBeVisible();
    await expect(footer.locator('.footer-bottom')).toContainText(
      String(new Date().getFullYear()),
    );
  });

  test('is translated on the Spanish site', async ({ page }) => {
    await page.goto('/es/');
    await expect(page.locator('.footer-location-title')).toHaveText(['Estados Unidos', 'México']);
  });

  test('links to the terms and conditions in each language', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Terms and Conditions' }).click();
    await expect(page).toHaveURL(/\/terms$/);
    await expect(page.locator('h1')).toHaveText('Terms and Conditions');

    await page.getByRole('button', { name: 'Switch to Español' }).click();
    await expect(page).toHaveURL(/\/es\/terms$/);
    await expect(page.locator('h1')).toHaveText('Términos y Condiciones');
  });
});

test.describe('Not found', () => {
  test('an unknown service shows "Service not found"', async ({ page }) => {
    await page.goto('/services/does-not-exist');
    await expect(page.locator('.error-message')).toHaveText('Service not found');
    await page.goto('/es/services/does-not-exist');
    await expect(page.locator('.error-message')).toHaveText('Servicio no encontrado');
  });

  test('an unknown page keeps the header and footer and links home', async ({ page }) => {
    await page.goto('/no-such-page');
    await expect(page.locator('h1')).toHaveText('Page not found');
    await expect(page.locator('header.site-header')).toBeVisible();
    await page.getByRole('link', { name: 'Back to the home page' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('.hero')).toBeVisible();
  });
});

test.describe('Behaviour', () => {
  test('navigating to a page scrolls back to the top', async ({ page }) => {
    await page.goto('/services');
    const lastCard = page.locator('.service-card').last();
    await lastCard.scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
    await lastCard.click();
    await expect(page).toHaveURL(/\/services\/tourist-visas$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('navigating during a smooth scroll still opens the page at the top', async ({ page }) => {
    await page.goto('/services');
    await page.locator('.service-card').last().evaluate((card: HTMLElement) => {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.click();
    });
    await expect(page).toHaveURL(/\/services\/tourist-visas$/);
    // Wait until the interrupted scroll would have finished: it can start at 0 and move later.
    await page.waitForTimeout(1000);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('service cards can be opened with the keyboard', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard navigation is a desktop interaction');
    await page.goto('/services');
    await page.locator('.service-card').first().focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/services\/tax-preparation$/);
  });

  test('home page buttons lead to services and contact', async ({ page }) => {
    await page.goto('/');
    await page.locator('.services-button').click();
    await expect(page).toHaveURL(/\/services$/);
    await page.goto('/');
    await page.locator('.contact-button').click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test('the hero button scrolls to the services section', async ({ page }) => {
    await page.goto('/');
    await page.locator('.hero-button').click();
    await expect(page.locator('#services-section')).toBeInViewport();
  });
});
