# Project Structure

This page maps the repository: where pages, shared code, tests and configuration live.

## Directory Layout

```text
larios-income-tax-website/
├── docs/                    TechDocs source (this site)
├── e2e/                     Playwright end-to-end tests and the page list (routes.ts)
├── public/                  Copied as-is into dist/: images, favicon, robots.txt, sitemap.xml,
│                            404.html, staticwebapp.config.json
├── scripts/                 add-noindex-header.mjs (dev deploy only)
├── src/
│   ├── core/seo/            SEO helpers (seo.ts), localized URLs and the usePageSeo() hook
│   ├── features/
│   │   ├── home/            HomePage; Hero, ServicesOverview, ContactSection
│   │   ├── services/        ServicesPage, ServiceDetailPage
│   │   ├── contact/         ContactPage, OfficeMap, location-data.ts
│   │   ├── privacy/         PrivacyPage, privacy-policy.content.ts
│   │   ├── terms/           TermsPage, terms.content.ts
│   │   └── not-found/       NotFoundPage
│   ├── i18n/                Locales, message catalogs, translate, hooks, LocaleProvider
│   ├── shared/
│   │   ├── components/      Layout, Header, Footer, LanguageSwitcher, ImmigrationDisclosure,
│   │   │                    LegalDocument (privacy and terms layout), icons
│   │   ├── constants/       Services catalog, business info, site URL, SEO schemas, social links
│   │   └── models/          Service, SEO and legal document types
│   ├── test/                Render helpers: renderWithProviders, renderApp
│   ├── App.tsx              Routes for both locales
│   ├── main.tsx             Entry point: BrowserRouter, Roboto imports, global CSS
│   └── index.css            Design tokens (CSS custom properties) and global styles
├── index.html               Shell with default SEO tags
├── vite.config.ts           Vite, Vitest and preview headers
├── playwright.config.ts     End-to-end projects and web server
├── eslint.config.js         ESLint flat config
├── tsconfig.json            Solution file that references the configs below
├── tsconfig.app.json        src/
├── tsconfig.node.json       Tooling files (vite.config.ts)
└── tsconfig.e2e.json        Playwright config and e2e/
```

## Conventions

- **Feature folders.** Each feature in `src/features/<feature>/` has `pages/` and, where needed, `components/`. Code
  shared by several features goes into `src/shared/`.
- **Scoped CSS.** Each component has a CSS file next to it. Its selectors start with the component's root class, such
  as `.services-page .service-card`.
- **Tests next to code.** Unit tests are `*.test.ts` or `*.test.tsx` files beside the module they test. Browser tests
  live in `e2e/`. See [Testing](../guides/testing.md).
- **Components export components only.** `react-refresh` requires a `.tsx` file to export components. Put helpers and
  constants in a `.ts` module.

## Next Steps

- [Architecture](index.md): how the pieces connect at runtime
- [Internationalization](i18n.md): the `src/i18n/` modules
