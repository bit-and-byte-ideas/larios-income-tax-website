/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `vite preview` sends the same security headers (CSP included) as Azure Static Web Apps,
// so the Playwright e2e suite runs against the production policy.
const staticWebAppConfig = JSON.parse(
  readFileSync(new URL('./public/staticwebapp.config.json', import.meta.url), 'utf8'),
) as { globalHeaders: Record<string, string> }

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    headers: staticWebAppConfig.globalHeaders,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    css: false,
    // Playwright specs live in e2e/ and run with `pnpm test:e2e`.
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
