# Larios Income Tax Website

This site documents the bilingual (English and Spanish) website for Larios Income Tax and Immigration. It is a React 19
single-page app built with Vite, served in both languages from one build, and deployed to Azure Static Web Apps.

## Business Information

| Office        | Address                                                | Phone          |
| ------------- | ------------------------------------------------------ | -------------- |
| San Diego, CA | 3317 El Cajon Blvd, San Diego, CA 92104, United States | (619) 972-3350 |
| Tijuana, B.C. | Av. Las Plazas No. 17101-1, Rinconada de Otay, Tijuana | (619) 949-8007 |

The English site shows the San Diego office on the contact page. The Spanish site shows the Tijuana office.

## Technology Stack

- React 19 and TypeScript 7, built with Vite 8
- react-router 8 for client-side routing
- Vitest with Testing Library (unit tests) and Playwright (end-to-end tests)
- ESLint flat config, commitlint and the pre-commit framework
- pnpm (via Corepack), Node.js 24
- Azure Static Web Apps for hosting

## Documentation Map

- [Getting Started](getting-started/index.md): prerequisites and the quick start
- [Local Development](getting-started/development.md): the dev server and daily checks
- [Environment Configuration](getting-started/environment.md): build-time variables and the site URL
- [Architecture](architecture/index.md): how the app is put together
- [Project Structure](architecture/project-structure.md): directory layout
- [Internationalization](architecture/i18n.md): locales, message catalogs and URLs
- [Features](features/index.md): pages and behavior
- [Services Catalog](features/services.md): the services list and how to change it
- [Contact Page](features/contact.md): office selection by locale
- [Web Analytics](features/analytics.md): Cloudflare visit statistics
- [Compliance](guides/compliance.md): privacy, advertising and disclosure rules
- [SEO](features/seo.md): page metadata, hreflang and structured data
- [Styling and Themes](features/themes.md): design tokens and palettes
- [Guides](guides/testing.md): testing, code quality, CI/CD, deployment and content changes
- [Reference](reference/commands.md): every script, and the Azure Static Web Apps configuration

!!! note
    The repository README is the entry point. It covers the quick start, the commands table and deployment
    at a glance; these pages hold the details.

## Next Steps

- New to the project? Start with [Getting Started](getting-started/index.md).
- Changing content? See [Adding a Service](guides/adding-services.md) or
  [Adding Translations](guides/adding-translations.md).
