# Local Development

This page covers the daily workflow: running the dev server, checking both languages, and the checks to run before a
commit.

## Dev Server

```bash
pnpm dev
```

Vite serves the site at <http://localhost:5173> with hot module replacement. One server runs both languages:

- `/` is English (en-US)
- `/es/` is Spanish (es-MX)

!!! warning
    The Vite dev server does not send the production security headers. The Content Security Policy is only enforced
    by `pnpm build` followed by `pnpm preview`, which serves `dist/` on port 4173 with the headers from
    `public/staticwebapp.config.json`. Test CSP-sensitive changes that way.

## Checks

| Command           | What it checks                                                           |
| ----------------- | ------------------------------------------------------------------------ |
| `pnpm lint`       | ESLint across the repository                                             |
| `pnpm typecheck`  | TypeScript project references (`tsc -b`), including Spanish message keys |
| `pnpm test`       | Unit tests, once                                                         |
| `pnpm test:watch` | Unit tests in watch mode                                                 |
| `pnpm build`      | Type-check, then the production build into `dist/`                       |
| `pnpm test:e2e`   | Playwright tests against the built site (run `pnpm build` first)         |

The pre-commit hooks run ESLint (with `--fix`), `pnpm typecheck` and `pnpm test` on each commit. See
[Code Quality](../guides/code-quality.md).

## Adding a Page

Routes are declared once in `src/App.tsx`. `LocaleRoutes` is mounted under `/es/*` and under `/*`, so a new route is
available in both languages automatically. Each page should:

1. Call `usePageSeo()` with its metadata and hreflang alternates. See [SEO](../features/seo.md).
2. Take its text from the message catalogs with `useTranslate()`. See [Internationalization](../architecture/i18n.md).
3. Add its URLs to `e2e/routes.ts` and `public/sitemap.xml`.

## Next Steps

- [Testing](../guides/testing.md): writing unit tests and running the end-to-end suite
- [Adding Translations](../guides/adding-translations.md): adding text in both languages
