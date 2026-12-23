import { test, expect } from '@playwright/test';
import { stubBookings } from './bookings';

test.describe('Navigation', () => {
  test('Home nav link is active on home page', async ({ page }) => {
    await page.goto('/');
    const homeButton = page.locator('nav.main-nav a', { hasText: 'Home' });
    await expect(homeButton).toHaveClass(/active-link/);
  });

  test('Services nav link is active on services page', async ({ page }) => {
    await page.goto('/services');
    const servicesButton = page.locator('nav.main-nav a', { hasText: 'Services' });
    await expect(servicesButton).toHaveClass(/active-link/);
  });

  test('Contact nav link is active on contact page', async ({ page }) => {
    await page.goto('/contact');
    const contactButton = page.locator('nav.main-nav a', { hasText: 'Contact' });
    await expect(contactButton).toHaveClass(/active-link/);
  });

  test('Book Online nav link is active on the booking page', async ({ page }) => {
    await stubBookings(page);
    await page.goto('/appointments');
    const bookButton = page.locator('nav.main-nav a', { hasText: 'Book Online' });
    await expect(bookButton).toHaveClass(/active-link/);
  });

  test('Inactive nav links do not have active-link class', async ({ page }) => {
    await page.goto('/');
    for (const label of ['Services', 'Book Online', 'Contact']) {
      await expect(page.locator('nav.main-nav a', { hasText: label })).not.toHaveClass(
        /active-link/,
      );
    }
  });

  test('Clicking Book Online nav link navigates to /appointments', async ({ page }) => {
    await stubBookings(page);
    await page.goto('/');
    await page.locator('nav.main-nav a', { hasText: 'Book Online' }).click();
    await expect(page).toHaveURL(/\/appointments$/);
  });

  test('Clicking Services nav link navigates to /services', async ({ page }) => {
    await page.goto('/');
    await page.locator('nav.main-nav a', { hasText: 'Services' }).click();
    await expect(page).toHaveURL(/\/services$/);
  });

  test('Clicking Contact nav link navigates to /contact', async ({ page }) => {
    await page.goto('/');
    await page.locator('nav.main-nav a', { hasText: 'Contact' }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test('Clicking Home nav link navigates to /', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('nav.main-nav a', { hasText: 'Home' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
