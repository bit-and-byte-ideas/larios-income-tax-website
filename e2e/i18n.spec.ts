import { test, expect } from './test';

test.describe('Spanish site', () => {
  test('home page is in Spanish', async ({ page }) => {
    await page.goto('/es/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-MX');
    await expect(page.locator('.hero-title')).toContainText('SIENTE LA DIFERENCIA');
    await expect(page.locator('.services-grid .service-card')).toHaveCount(3);
    await expect(page.locator('nav.main-nav a')).toHaveText([
      'Inicio',
      'Servicios',
      'Reservar en Línea',
      'Contacto',
    ]);
  });

  test('English pages are in English', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
    await expect(page.locator('nav.main-nav a')).toHaveText([
      'Home',
      'Services',
      'Book Online',
      'Contact',
    ]);
  });

  test('navigation stays on the Spanish site', async ({ page }) => {
    await page.goto('/es/');
    await page.locator('nav.main-nav a', { hasText: 'Servicios' }).click();
    await expect(page).toHaveURL(/\/es\/services$/);
    await expect(page.locator('h1')).toHaveText(/nuestros servicios/i);
    await page.locator('.service-card').nth(2).click();
    await expect(page).toHaveURL(/\/es\/services\/translations$/);
    await expect(page.locator('h1')).toHaveText('Traducciones');
    await expect(page.locator('.service-chip')).toHaveText(['1 hr 50 min', 'Consulta Gratuita']);
    await page.locator('nav.main-nav a', { hasText: 'Contacto' }).click();
    await expect(page).toHaveURL(/\/es\/contact$/);
  });

  for (const path of ['/', '/es/']) {
    test(`the header of ${path} fits just above the stacked layout`, async ({ page }) => {
      await page.setViewportSize({ width: 969, height: 900 });
      await page.goto(path);
      // The fallback font is wider than Roboto.
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const box = await page.locator('.header-contact').boundingBox();
      expect((box?.x ?? 0) + (box?.width ?? Infinity)).toBeLessThanOrEqual(969);
    });
  }

  test('the language switcher keeps the current page', async ({ page }) => {
    await page.goto('/services/itins');
    await page.getByRole('button', { name: 'Switch to Español' }).click();
    await expect(page).toHaveURL(/\/es\/services\/itins$/);
    await expect(page.getByRole('button', { name: 'Cambiar a Español' })).toBeDisabled();
    await page.getByRole('button', { name: 'Cambiar a English' }).click();
    await expect(page).toHaveURL(/\/services\/itins$/);
    await expect(page).not.toHaveURL(/\/es\//);
  });

  test('deep links to Spanish pages load directly', async ({ page }) => {
    const response = await page.goto('/es/services/tourist-visas');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Visas de Turista');
  });

  test('contact page shows the US office in English', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('.contact-heading')).toHaveText('CONTACT US');
    await expect(page.locator('.contact-info-card')).toContainText('San Diego');
    await expect(page.locator('.call-button')).toHaveAttribute('href', 'tel:+16199723350');
  });

  test('contact page shows the Mexico office in Spanish', async ({ page }) => {
    await page.goto('/es/contact');
    await expect(page.locator('.contact-heading')).toHaveText('CONTÁCTENOS');
    await expect(page.locator('.contact-info-card')).toContainText('Tijuana');
    await expect(page.locator('.call-button')).toHaveText(/Llámenos para una Cita/);
    await expect(page.locator('.call-button')).toHaveAttribute('href', 'tel:+16199498007');
  });
});
