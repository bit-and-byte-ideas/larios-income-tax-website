import { test, expect } from './test';
import { ALL_PATHS, ENGLISH_ONLY_PATHS, ENGLISH_PATHS, SPANISH_PATHS } from './routes';

const SITE = 'https://www.lariosincometax.com';

interface JsonLdNode {
  '@type': string;
  itemListElement?: { item: string }[];
}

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
      // An English-only page has no Spanish version to point to.
      await expect(page.locator('link[rel="alternate"][hreflang="es-MX"]')).toHaveCount(
        ENGLISH_ONLY_PATHS.includes(path) ? 0 : 1,
      );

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

  for (const path of ENGLISH_PATHS) {
    test(`${path} is canonical for itself in English`, async ({ page }) => {
      const url = `${SITE}${path}`;
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', url);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    });
  }

  for (const path of SPANISH_PATHS) {
    test(`${path} is canonical for itself in Spanish`, async ({ page }) => {
      const url = `${SITE}${path}`;
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', url);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_MX');

      const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
      const graph: JsonLdNode[] = JSON.parse(jsonLd ?? '')['@graph'];
      const breadcrumbs = graph
        .filter(node => node['@type'] === 'BreadcrumbList')
        .flatMap(node => node.itemListElement ?? []);
      for (const crumb of breadcrumbs) {
        expect(crumb.item).toMatch(new RegExp(`^${SITE}/es/`));
      }
    });
  }

  test('Spanish pages have Spanish titles', async ({ page }) => {
    for (const [path, title] of [
      ['/es/', /Larios Income Tax e Inmigración/],
      ['/es/services', /Impuestos, Inmigración y Traducciones/],
      ['/es/services/tax-preparation', /Preparación de Impuestos/],
      ['/es/contact', /Contáctenos Tijuana/],
    ] as const) {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
    }
  });
});
