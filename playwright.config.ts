import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests for the built site.
 *
 * By default the suite runs against the production build served by `vite preview`
 * (run `pnpm build` first), which sends the same security headers as Azure Static
 * Web Apps, so a CSP violation fails the tests. Set E2E_BASE_URL to test a deployed
 * site instead, e.g. E2E_BASE_URL=https://www.lariosincometax.com pnpm test:e2e
 */
const PORT = 4173;
const externalBaseUrl = process.env['E2E_BASE_URL'];

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 2 : 0,
  workers: process.env['CI'] ? 1 : undefined,
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'html',
  use: {
    baseURL: externalBaseUrl ?? `http://localhost:${PORT}`,
    trace: 'on-first-retry',
  },
  webServer: externalBaseUrl
    ? undefined
    : {
        command: `pnpm preview --port ${PORT} --strictPort`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !process.env['CI'],
      },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 14'] },
    },
  ],
});
