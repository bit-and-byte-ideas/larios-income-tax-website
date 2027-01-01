import { test, expect, type Page } from './test';
import {
  BOOKING_ORIGIN,
  BOOKINGS_STUB_TEXT,
  SAN_DIEGO_BOOKING_URL,
  TIJUANA_BOOKING_URL,
  stubBookings,
} from './bookings';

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

/** The booking page of each office: San Diego in English, Tijuana in Spanish. */
const BOOKING_PAGES = [
  {
    office: 'San Diego',
    path: '/appointments',
    bookingUrl: SAN_DIEGO_BOOKING_URL,
    home: '/',
    service: '/services/tax-preparation',
    navLabel: 'Book Online',
    heading: /book online/i,
    intro: 'San Diego office',
    showCalendar: 'Show booking calendar',
    frameTitle: 'Online booking calendar for our San Diego office',
    link: 'Schedule online',
    linkName: 'Schedule online (opens in a new tab)',
  },
  {
    office: 'Tijuana',
    path: '/es/appointments',
    bookingUrl: TIJUANA_BOOKING_URL,
    home: '/es/',
    service: '/es/services/tax-preparation',
    navLabel: 'Reservar en Línea',
    heading: /reservar en línea/i,
    intro: 'oficina de Tijuana',
    showCalendar: 'Mostrar calendario de citas',
    frameTitle: 'Calendario de citas en línea de nuestra oficina de Tijuana',
    link: 'Agendar en línea',
    linkName: 'Agendar en línea (se abre en una pestaña nueva)',
  },
] as const;

for (const booking of BOOKING_PAGES) {
  test.describe(`Booking page for ${booking.office}`, () => {
    test.beforeEach(async ({ page }) => {
      await stubBookings(page);
    });

    /** The calendar loads only after the visitor asks for it (see docs/guides/compliance.md). */
    const showCalendar = (page: Page) =>
      page.getByRole('button', { name: booking.showCalendar }).click();

    test('embeds the Bookings calendar on request and the CSP lets it load', async ({ page }) => {
      const violations = await watchCsp(page);
      await page.goto(booking.path);

      await expect(page.locator('h1')).toHaveText(booking.heading);
      await expect(page.locator('.book-online-intro')).toContainText(booking.intro);
      await expect(page.locator('.booking-calendar--consent')).toContainText('Microsoft Bookings');
      await expect(page.locator('iframe')).toHaveCount(0);

      await showCalendar(page);
      const frame = page.locator('iframe.booking-frame');
      await expect(frame).toBeVisible();
      await expect(frame).toHaveAttribute('src', booking.bookingUrl);
      await expect(frame).toHaveAttribute('title', booking.frameTitle);
      await expect(page.frameLocator('iframe.booking-frame').getByText(BOOKINGS_STUB_TEXT)).toBeVisible();

      expect(violations).toEqual([]);
    });

    test('the calendar is tall enough to use', async ({ page }) => {
      await page.goto(booking.path);
      await showCalendar(page);
      const box = await page.locator('iframe.booking-frame').boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(600);
      const viewport = page.viewportSize();
      expect(box?.width).toBeLessThanOrEqual(viewport?.width ?? Infinity);
    });

    test('offers the booking page in a new tab', async ({ page }) => {
      await page.goto(booking.path);
      const link = page.getByRole('link', { name: booking.linkName });
      await expect(link).toHaveText(booking.link);
      await expect(link).toHaveAttribute('href', booking.bookingUrl);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);

      const popupPromise = page.waitForEvent('popup');
      await link.click();
      const popup = await popupPromise;
      await expect(popup).toHaveURL(booking.bookingUrl);
      await expect(popup.getByText(BOOKINGS_STUB_TEXT)).toBeVisible();
    });

    test('the server allows the Bookings origin in frame-src', async ({ page }) => {
      const response = await page.goto(booking.path);
      const csp = (await response?.allHeaders())?.['content-security-policy'] ?? '';
      const frameSrc = csp.split(';').find(part => part.trim().startsWith('frame-src')) ?? '';
      expect(frameSrc).toContain(BOOKING_ORIGIN);
    });

    test('is reached from the header', async ({ page }) => {
      await page.goto(booking.home);
      const navLink = page.locator('nav.main-nav a', { hasText: booking.navLabel });
      await navLink.click();
      await expect(page).toHaveURL(new RegExp(`${booking.path}$`));
      await expect(navLink).toHaveClass(/active-link/);
    });

    test('is reached from a service page', async ({ page }) => {
      await page.goto(booking.service);
      await page.locator('.book-online-button').click();
      await expect(page).toHaveURL(new RegExp(`${booking.path}$`));
      await expect(page.getByRole('button', { name: booking.showCalendar })).toBeVisible();
    });
  });
}

test('switching language on the booking page switches the office', async ({ page }) => {
  await stubBookings(page);
  await page.goto('/appointments');
  await page.getByRole('button', { name: 'Show booking calendar' }).click();
  await page.getByRole('button', { name: 'Switch to Español' }).click();
  await expect(page).toHaveURL(/\/es\/appointments$/);
  await expect(page.locator('.book-online-intro')).toContainText('oficina de Tijuana');
  // The other office's calendar waits for the visitor too.
  await expect(page.locator('iframe.booking-frame')).toHaveCount(0);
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
  for (const booking of BOOKING_PAGES) {
    test(`the real ${booking.office} calendar loads in the frame`, async ({ page, baseURL }) => {
      test.skip(!baseURL?.startsWith('https://'), 'Needs an HTTPS site (set E2E_BASE_URL).');
      await page.goto(booking.path);
      await page.getByRole('button', { name: booking.showCalendar }).click();
      await expect(
        page
          .frameLocator('iframe.booking-frame')
          .getByText('Larios Income Tax', { exact: false })
          .first(),
      ).toBeVisible({ timeout: 30_000 });
    });
  }
});
