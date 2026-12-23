# Testing

The project has two test layers. Unit tests run in jsdom with Vitest and Testing Library. End-to-end tests run in real
browsers with Playwright against the production build.

## Unit Tests

```bash
pnpm test                                  # run once (CI and pre-commit)
pnpm test:watch                            # watch mode
pnpm test src/i18n/messages.test.ts        # a single file
```

- Test files are `*.test.ts` or `*.test.tsx`, placed next to the code under `src/`.
- Vitest runs with `globals: true` and the jsdom environment. Its configuration is the `test` key in `vite.config.ts`.
- `src/setupTests.ts` registers the `@testing-library/jest-dom` matchers and stubs `window.scrollTo`.
- CSS imports are disabled in tests (`css: false`).

### Render Helpers

`src/test/render.tsx` provides two helpers:

| Helper                             | Use it to                                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------------------------- |
| `renderWithProviders(ui, options)` | Mount one component inside a router and a locale. Options: `path`, `routePath`, `locale`. |
| `renderApp(path)`                  | Render the whole app, header and footer included, at a URL.                               |

```tsx
import { screen } from '@testing-library/react';
import { renderApp } from '../test/render';

it('shows the ITINs service at its detail URL', () => {
  renderApp('/services/itins');
  expect(screen.getByRole('heading', { level: 1, name: 'ITINs' })).toBeInTheDocument();
});
```

`src/test/head.ts` reads back the SEO tags a page wrote: `getHeadSeo()` returns the title, description, keywords,
canonical URL, `og:url`, `og:locale`, hreflang alternates and breadcrumbs. Call `resetHead()` in `afterEach`, because
the tags stay in `document.head` between tests.

## End-to-End Tests

End-to-end specs live in `e2e/` and are not run by `pnpm test`.

One-time browser install, the same command CI uses:

```bash
pnpm exec playwright install --with-deps chromium webkit
```

Then build and run the suite:

```bash
pnpm build
pnpm test:e2e
pnpm test:e2e:report    # open the last HTML report
```

By default Playwright starts `pnpm preview --port 4173`. The preview server sends the same security headers as
production, so a Content Security Policy violation fails the test. The suite runs three projects: `chromium`,
`Mobile Chrome` (Pixel 7) and `Mobile Safari` (iPhone 14).

To test a deployed site instead, skip the local server by setting `E2E_BASE_URL`:

```bash
E2E_BASE_URL=https://www.lariosincometax.com pnpm test:e2e
```

### Analytics Stub

Import `test` and `expect` from `e2e/test.ts`, not from `@playwright/test`. That `test` replaces Cloudflare Web Analytics
with a local stub, so test visits are never counted. The browser still applies the Content Security Policy to the stub.

### What the Suite Covers

- `e2e/routes.ts` lists every page in both languages. Specs iterate over it.
- `health.spec.ts` checks each page for console errors, CSP violations, failed requests and HTTP errors from the
  site's own assets.
- `privacy.spec.ts` checks that no page sets cookies or uses browser storage, and that the only third party a page
  contacts on its own is Cloudflare Web Analytics.
- Other specs cover the header, navigation, home, services, contact, layout, i18n and SEO.

## Next Steps

- [Code Quality](code-quality.md): lint, typecheck and the pre-commit hooks
- [CI and Deployment](ci-cd.md): where these suites run
