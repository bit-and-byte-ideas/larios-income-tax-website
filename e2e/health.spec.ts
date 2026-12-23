import { test, expect, type Page } from '@playwright/test';
import { stubBookings } from './bookings';
import { ALL_PATHS } from './routes';

/** Hosts the site embeds but that may be unreachable from the test machine. */
const THIRD_PARTY = /^https:\/\/(www\.)?google\.com\//;

async function collectProblems(page: Page) {
  const problems: string[] = [];
  // The booking iframe gets a local stand-in, so these checks cover the site's own page.
  await stubBookings(page);
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', event => {
      console.error(`CSP violation: ${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  page.on('console', message => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });
  page.on('pageerror', error => problems.push(`page error: ${error.message}`));
  page.on('response', response => {
    if (response.status() >= 400 && !THIRD_PARTY.test(response.url())) {
      problems.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });
  page.on('requestfailed', request => {
    if (!THIRD_PARTY.test(request.url())) problems.push(`failed: ${request.url()}`);
  });
  return problems;
}

test.describe('Page health', () => {
  for (const path of ALL_PATHS) {
    test(`${path} loads with no errors, CSP violations or broken assets`, async ({ page }) => {
      const problems = await collectProblems(page);
      await page.goto(path);
      await expect(page.locator('main')).not.toBeEmpty();

      // Every image (lazy ones included) must load.
      const images = page.locator('img');
      for (let i = 0; i < (await images.count()); i++) {
        const image = images.nth(i);
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
          .toBeGreaterThan(0);
      }
      await page.waitForLoadState('networkidle');

      expect(problems).toEqual([]);
    });
  }

  test('fonts are self-hosted and load', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(await page.evaluate(() => document.fonts.check('400 16px Roboto'))).toBe(true);
    const external = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .map(entry => entry.name)
        .filter(url => /fonts\.(googleapis|gstatic)\.com/.test(url)),
    );
    expect(external).toEqual([]);
  });
});
