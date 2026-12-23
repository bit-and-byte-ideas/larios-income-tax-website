import { test, expect, type Page } from '@playwright/test';
import { BOOKING_ORIGIN, BOOKING_URL, BOOKINGS_STUB_TEXT, stubBookings } from './bookings';

/** Records CSP violations so a blocked iframe fails the test. */
async function watchCsp(page: Page) {
  const violations: string[] = [];
  await page.exposeFunction('reportCspViolation', (text: string) => violations.push(text));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', event => {
      (window as unknown as { reportCspViolation: (text: string) => void }).reportCspViolation(
        `${event.violatedDirective} ${event.blockedURI}`,
      );
    });
  });
  return violations;
}

/** The calendar loads only after the visitor asks for it (see docs/guides/compliance.md). */
async function showCalendar(page: Page) {
  await page.getByRole('button', { name: 'Show booking calendar' }).click();
}

test.describe('Book Online page', () => {
  test.beforeEach(async ({ page }) => {
    await stubBookings(page);
  });

  test('embeds the Bookings calendar on request and the CSP lets it load', async ({ page }) => {
    const violations = await watchCsp(page);
    await page.goto('/appointments');

    await expect(page.locator('h1')).toHaveText(/book online/i);
    await expect(page.locator('.book-online-intro')).toContainText('San Diego office');
    await expect(page.locator('.booking-calendar--consent')).toContainText('Microsoft Bookings');
    await expect(page.locator('iframe')).toHaveCount(0);

    await showCalendar(page);
    const frame = page.locator('iframe.booking-frame');
    await expect(frame).toBeVisible();
    await expect(frame).toHaveAttribute('src', BOOKING_URL);
    await expect(frame).toHaveAttribute('title', 'Online booking calendar for our San Diego office');
    await expect(page.frameLocator('iframe.booking-frame').getByText(BOOKINGS_STUB_TEXT)).toBeVisible();

    expect(violations).toEqual([]);
  });

  test('the calendar is tall enough to use', async ({ page }) => {
    await page.goto('/appointments');
    await showCalendar(page);
    const box = await page.locator('iframe.booking-frame').boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(600);
    const viewport = page.viewportSize();
    expect(box?.width).toBeLessThanOrEqual(viewport?.width ?? Infinity);
  });

  test('offers the booking page in a new tab', async ({ page }) => {
    await page.goto('/appointments');
    const link = page.getByRole('link', { name: 'Schedule online (opens in a new tab)' });
    await expect(link).toHaveText('Schedule online');
    await expect(link).toHaveAttribute('href', BOOKING_URL);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);

    const popupPromise = page.waitForEvent('popup');
    await link.click();
    const popup = await popupPromise;
    await expect(popup).toHaveURL(BOOKING_URL);
    await expect(popup.getByText(BOOKINGS_STUB_TEXT)).toBeVisible();
  });

  test('lists English as its only hreflang alternate', async ({ page }) => {
    await page.goto('/appointments');
    await expect(page.locator('link[rel="alternate"][hreflang="en-US"]')).toHaveAttribute(
      'href',
      'https://lariosincometax.com/appointments',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="es-MX"]')).toHaveCount(0);
  });

  test('switching to Spanish shows the Spanish contact page', async ({ page }) => {
    await page.goto('/appointments');
    await page.getByRole('button', { name: 'Switch to Español' }).click();
    await expect(page).toHaveURL(/\/es\/contact$/);
    await expect(page.locator('h1')).toHaveText('CONTÁCTENOS');
  });

  test('the server allows the Bookings origin in frame-src', async ({ page }) => {
    const response = await page.goto('/appointments');
    const csp = (await response?.allHeaders())?.['content-security-policy'] ?? '';
    const frameSrc = csp.split(';').find(part => part.trim().startsWith('frame-src')) ?? '';
    expect(frameSrc).toContain(BOOKING_ORIGIN);
  });
});

test.describe('Reaching the booking page', () => {
  test.beforeEach(async ({ page }) => {
    await stubBookings(page);
  });

  test('from the header', async ({ page }) => {
    await page.goto('/');
    await page.locator('nav.main-nav a', { hasText: 'Book Online' }).click();
    await expect(page).toHaveURL(/\/appointments$/);
    await expect(page.locator('nav.main-nav a', { hasText: 'Book Online' })).toHaveClass(
      /active-link/,
    );
  });

  test('from a service page', async ({ page }) => {
    await page.goto('/services/tax-preparation');
    await page.locator('.book-online-button').click();
    await expect(page).toHaveURL(/\/appointments$/);
    await expect(page.getByRole('button', { name: 'Show booking calendar' })).toBeVisible();
  });
});

test.describe('Spanish site (booking is for the San Diego office only)', () => {
  test.beforeEach(async ({ page }) => {
    await stubBookings(page);
  });

  test('has no booking link in the header', async ({ page }) => {
    await page.goto('/es/');
    await expect(page.locator('nav.main-nav a')).toHaveText(['Inicio', 'Servicios', 'Contacto']);
    await expect(page.locator('a[href*="appointments"]')).toHaveCount(0);
  });

  test('service pages offer the call button only', async ({ page }) => {
    await page.goto('/es/services/itins');
    await expect(page.locator('.book-now-button')).toBeVisible();
    await expect(page.locator('.book-online-button')).toHaveCount(0);
  });

  test('/es/appointments is not found and embeds no calendar', async ({ page }) => {
    await page.goto('/es/appointments');
    await expect(page.locator('main')).toContainText('Página no encontrada');
    await expect(page.locator('iframe.booking-frame')).toHaveCount(0);
  });
});

test.describe('Old booking URL', () => {
  test('/book-online is not found and embeds no calendar', async ({ page }) => {
    await stubBookings(page);
    await page.goto('/book-online');
    await expect(page.locator('main')).toContainText('Page not found');
    await expect(page.locator('iframe.booking-frame')).toHaveCount(0);
  });
});

/**
 * Against a deployed HTTPS site (E2E_BASE_URL=https://…), check the real calendar loads:
 * Microsoft refuses to be framed by an http page, so this cannot run against `vite preview`.
 */
test.describe('Live Microsoft Bookings', () => {
  test('the real calendar loads in the frame', async ({ page, baseURL }) => {
    test.skip(!baseURL?.startsWith('https://'), 'Needs an HTTPS site (set E2E_BASE_URL).');
    await page.goto('/appointments');
    await showCalendar(page);
    await expect(
      page.frameLocator('iframe.booking-frame').getByText('Larios Income Tax', { exact: false }).first(),
    ).toBeVisible({ timeout: 30_000 });
  });
});
