# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Website for lariosincometax.com, a bilingual (English/Spanish) income tax and immigration services business with
offices in San Diego and Tijuana. It follows the `frontend-react-template` standard.

## Stack

Vite + React 19 + TypeScript, based on the `frontend-react-template` repository (`create-vite`'s `react-ts`
template). Routing uses `react-router`. Package manager is **pnpm** (managed via Corepack — `corepack enable pnpm`
if missing).

TypeScript 7 (the native `tsc`) is installed as `@typescript/native` (`npm:typescript@~7.0.2`) and runs `tsc -b`.
The `typescript` entry is an alias for `@typescript/typescript6`, the TypeScript 6 JavaScript API, because
typescript-eslint does not support TypeScript 7.0 and resolves its `typescript` peer from it. Keep both entries until
typescript-eslint supports TypeScript 7.

## Commands

- `pnpm dev` — start the Vite dev server with HMR (English at `/`, Spanish at `/es/`).
- `pnpm build` — type-check the project (`tsc -b`) and produce a production bundle in `dist/`. The `tsc -b` step
  is gating: type errors fail the build.
- `pnpm lint` — run ESLint across the repo using the flat-config in `eslint.config.js`.
- `pnpm typecheck` — `tsc -b` only (the type-check half of `build`).
- `pnpm test` — run the Vitest unit suite once. `pnpm test:watch` for watch mode.
- `pnpm test:e2e` — run the Playwright end-to-end suite against the built site (run `pnpm build` first).
  `pnpm test:e2e:report` opens the last HTML report.
- `pnpm preview` — serve the built `dist/` locally to sanity-check the production output.

These scripts are the single source of truth: the local pre-commit hooks and the CI workflow both invoke them, so a
green commit and a green CI run can't disagree. Change behavior by editing the script in `package.json`, not by
duplicating flags in a hook or workflow.

## Testing

Vitest with the jsdom environment and Testing Library. Config lives in `vite.config.ts` under the `test` key
(`globals: true`, `setupFiles: ['./src/setupTests.ts']`, only `src/**/*.test.{ts,tsx}`); `src/setupTests.ts`
registers `@testing-library/jest-dom` matchers. Co-locate tests as `*.test.ts(x)` next to the code. Test files live
under `src/`, so `tsc -b` type-checks them, but Vite tree-shakes them out of the production bundle.

`src/test/render.tsx` has the render helpers: `renderWithProviders(ui, { path, routePath, locale })` mounts a
component inside a `MemoryRouter` and a locale, `renderApp(path)` renders the whole app at a URL.
`src/test/head.ts` has `getHeadSeo()`, which reads a page's SEO tags back from `document.head`, and `resetHead()`.

End-to-end tests live in `e2e/` and use Playwright (`playwright.config.ts`). By default they serve `dist/` with
`vite preview` on port 4173, which sends the same security headers as production (see `vite.config.ts`), so a CSP
violation fails the suite. Set `E2E_BASE_URL` to run them against a deployed site. Projects: `chromium`,
`Mobile Chrome`, `Mobile Safari`. `e2e/routes.ts` lists every page in each of its languages; `e2e/health.spec.ts` checks
each one for console errors, CSP violations and broken assets. Specs import `test` and `expect` from `e2e/test.ts`,
which stubs Cloudflare Web Analytics so test visits are never counted.

## TypeScript layout

Uses TS project references — the root `tsconfig.json` is just a solution file and references three real configs:

- `tsconfig.app.json` — covers `src/` (browser code). Bundler-mode resolution, `verbatimModuleSyntax`,
  `noUnusedLocals`/`noUnusedParameters`, and `erasableSyntaxOnly` are all on, which means: type-only imports must
  use `import type`, unused symbols fail the build, and TS-only syntax that can't be erased (enums, namespaces,
  parameter properties) is rejected. Prefer plain unions/objects over `enum`.
- `tsconfig.node.json` — covers tooling files (`vite.config.ts`).
- `tsconfig.e2e.json` — covers `playwright.config.ts` and `e2e/` (Node types plus the DOM lib, because Playwright
  runs some test callbacks in the browser).

When changing TS config, edit the appropriate referenced file, not the root.

## ESLint

Flat config (`eslint.config.js`) extends `@eslint/js` recommended, `typescript-eslint` recommended,
`eslint-plugin-react-hooks` flat recommended, and `eslint-plugin-react-refresh`'s `vite` preset. `dist` is globally
ignored. Rules are **not** type-aware by default; if turning on `recommendedTypeChecked`, wire
`parserOptions.project` to the tsconfigs as shown in `docs/guides/code-quality.md`.
`react-refresh/only-export-components` means a `.tsx` file exports only components: put helpers and constants in a
`.ts` module.

## React Compiler

Not enabled. See `docs/guides/code-quality.md` if/when adding it.

## Architecture

```text
src/
├── main.tsx                 # Fonts, global CSS, BrowserRouter
├── App.tsx                  # Routes, mounted once for English (/) and once for Spanish (/es/)
├── index.css                # Design tokens (CSS custom properties) and global styles
├── core/seo/                # Meta tags, canonical, hreflang, JSON-LD; usePageSeo(); localized SEO URLs
├── i18n/                    # Locales, message catalogs, useLocale()/useTranslate()/useLocalizedPath()
├── features/<feature>/      # pages/ and components/: home, services, booking, contact, privacy, terms, not-found
├── shared/components/       # Layout, header, footer, language switcher, icons
├── shared/constants/        # Business info, services catalog, SEO schemas, social links
├── shared/models/           # Shared types
└── test/                    # Test helpers
```

- Each component has its own plain CSS file whose selectors start with the component's root class
  (`.services-page .service-card`), so styles stay scoped without a CSS framework. Shared values (colors,
  fonts, spacing) are CSS custom properties in `src/index.css`.
- Roboto is self-hosted through `@fontsource/roboto`; the strict CSP blocks Google Fonts and other CDNs.
- Every page calls `usePageSeo()` with its title, description, canonical URL, hreflang alternates and JSON-LD,
  all in the current locale (see Internationalization below).
- Unknown URLs render `NotFoundPage` inside the layout. It and an unknown service id call `useNoIndex()`
  (`src/core/seo/useNoIndex.ts`), because the hosting serves them with status 200.

## Services management

`src/shared/constants/services.constants.ts` is the **single source of truth** for the business services. Each entry
in `BUSINESS_SERVICES` holds the `id` (kebab-case, used in `/services/:id`), the `image`, its `imagePosition` (CSS
`object-position` for the wide crop on the services list), the `duration` message key, `featured` (shown on the home
page) and `immigration` (shows the "not attorneys" disclosure). The service's text lives in the message catalogs under
`services.<id>.title`, `services.<id>.imageAlt` (image description, detail page), `services.<id>.brief` (1–2
sentences, services list) and `services.<id>.description` (3–5 sentences, detail page). Use `getAllServices(locale)`,
`getFeaturedServices(locale)` and `getServiceById(id, locale)`.

To add a service:

1. Add the entry to `BUSINESS_SERVICES`.
2. Add `services.<id>.title`, `.imageAlt`, `.brief` and `.description` to `src/i18n/messages.en.ts` and the Spanish
   text to `src/i18n/messages.es.ts` (a missing Spanish key fails `pnpm typecheck`).
3. Save the image as `public/assets/images/<id>.avif` (1536 × 1024), then run
   `scripts/make-image-variants.sh public/assets/images/<id>.avif 384 768` (macOS) for the smaller copies the
   `srcset` uses (`pnpm test` fails until they exist).
4. Add its English and Spanish SEO text to `SERVICE_METADATA` in
   `src/features/services/pages/ServiceDetailPage.tsx` (a missing entry fails `pnpm typecheck`).
5. Add the id to `e2e/routes.ts` and the English and Spanish URLs, with their hreflang alternates, to
   `public/sitemap.xml` (`pnpm test` fails until they are there), and update the counts in the tests.

Current services: Tax Preparation, Immigration Services and Translations (featured); E-File & Refund Advance
Loans (id `e-file-rapid-refund`), Dual Citizenship, U.S. Citizenship, Global Entry/Sentri, ITINs, Tourist Visas.

## Compliance

Read `docs/guides/compliance.md` before changing marketing text or adding a form, cookie, analytics tool or embed. In
short: no refund or immigration outcome promises, no "notario", refund advances are loans, immigration services carry
the disclosure, and the privacy policy (`src/features/privacy/privacy-policy.content.ts`) must match what the site does.
The terms and conditions (`src/features/terms/terms.content.ts`) cover the use of the website; both legal pages share
the `LegalDocument` layout.
The Google map on the contact page loads only on request.

The service images are AI-generated and show people who do not exist. `AiImageNotice`
(`src/shared/components/ai-image-notice/`) says so next to the images on the home page, the services page and every
service detail page (California SB 1050); keep it there, and do not use it for photos of real people. The site has no
chatbot or automated decisions, and the privacy policy says so. The compliance guide's "California Laws Reviewed" table
records which laws apply and why.

Cloudflare Web Analytics (snippet in `index.html`) is the only third party that loads without a click; see
`docs/features/analytics.md`. Its addresses must stay in the CSP `script-src` and `connect-src`
(`src/core/analytics.test.ts` checks them).

## Online booking

The appointments page embeds an office's Microsoft Bookings calendar in an iframe, with a "Schedule online" link that
opens it in a new tab. The office follows the locale: `/appointments` is San Diego, `/es/appointments` is Tijuana. Like
the contact map, the iframe loads only after the visitor selects "Show booking calendar" (`BookingCalendar`), and the
privacy policy describes it. `BookingCalendar` is keyed by locale, so switching language asks again.

The URLs are `BOOKING_URLS` in `src/shared/constants/booking.constants.ts`; their origin must stay in the CSP
`frame-src` (`booking.constants.test.ts` checks it). Microsoft Bookings only allows HTTPS parents
(`frame-ancestors https:`), so the calendar does not load from `http://localhost`. The e2e suite stubs it with
`stubBookings()` from `e2e/bookings.ts`; use that helper in any spec that opens the booking page.

## Internationalization (i18n)

One build serves both languages; the locale comes from the URL:

- English (en-US, primary market United States): `https://www.lariosincometax.com/`
- Spanish (es-MX, secondary market Mexico): `https://www.lariosincometax.com/es/`

`src/i18n/` holds the pieces:

- `locales.ts` — `getLocaleFromPath()`, `localizePath(path, locale)` (`('/services', 'es-MX')` → `/es/services`),
  `stripLocalePrefix()`.
- `messages.en.ts` — the English catalog; its keys define the `MessageKey` type.
- `messages.es.ts` — `Record<MessageKey, string>`, so every key needs a Spanish string.
- `useLocale()`, `useTranslate()` (returns `t(key)`), `useLocalizedPath()`; `LocaleProvider` sets `<html lang>`.

To add text: add the key and English string to `messages.en.ts`, the Spanish string to `messages.es.ts`, and use
`t('the.key')` in the component. Build links with `useLocalizedPath()` so they stay in the current language.

Locale-aware behavior:

- The header's flag buttons switch language and keep the current page; the current language's button is disabled.
- The contact page, appointments page and header show the United States office (San Diego) in English and the Mexico
  office (Tijuana) in Spanish.
- Every page sets its SEO metadata in the page's own language: title, description, keywords, Open Graph tags
  (`og:locale` `en_US` or `es_MX`) and breadcrumb JSON-LD. The canonical URL and `og:url` are the page's own URL
  (`/es/services` is canonical for itself), and both hreflang alternates (`en-US`, `es-MX`) are set on every page. Build
  these URLs with `getLocalizedUrl()`, `getAlternateLocales()` and `getOgLocale()` from
  `src/core/seo/localized-urls.ts`. The SEO text is a typed per-locale table (`Record<Locale, SeoText>`) next to
  each page's `get…Seo(locale)` function; `SERVICE_METADATA` is `Record<ServiceId, Record<Locale, SeoText>>`, so a
  service or language without SEO text fails `pnpm typecheck`.
- `public/sitemap.xml` lists every page in both languages with `xhtml:link` hreflang alternates.
  `src/core/seo/sitemap.test.ts` checks it against the routes and `BUSINESS_SERVICES`.

## Commit hygiene

- **Conventional Commits** are enforced. `commitlint.config.js` extends `@commitlint/config-conventional`, so commit
  headers must look like `feat: ...`, `fix(scope): ...`, `chore: ...`, etc.
- **pre-commit framework** (`.pre-commit-config.yaml`) wires local hooks:
  - `commit-msg` stage → `pnpm exec commitlint --edit` validates the message.
  - `pre-commit` stage → `eslint --fix` on staged JS/TS files (auto-fixing), then `pnpm typecheck` and `pnpm test`
    (whole-repo, matching CI).
- Lint is the one intentional pre-commit/CI divergence: locally it auto-fixes staged files; CI runs whole-repo
  `pnpm lint` as the backstop. Both use the same `eslint.config.js`, so the fixed code a commit produces is exactly
  what CI re-checks. typecheck and test are identical commands on both sides.
- New contributors must run `pre-commit install --hook-type pre-commit --hook-type commit-msg` once after cloning.
- **Do not bypass with `--no-verify`.** A Claude PreToolUse hook (`.claude/hooks/block-no-verify.sh`, wired in
  `.claude/settings.json`) rejects `git commit --no-verify` and `-n` to keep the gates honest. Fix the underlying
  hook failure instead.

## CI and deployment

`.github/workflows/ci.yml` runs on push/PR to `main`: job `build` runs `pnpm lint`, `pnpm build`, `pnpm test` — the
same scripts the pre-commit hooks use; job `e2e` installs the Playwright browsers, builds and runs
`pnpm test:e2e`. pnpm is pinned via the `packageManager` field in `package.json`, which both `corepack` locally and
`pnpm/action-setup` in CI honor. `.github/workflows/techdocs.yml` builds and checks the TechDocs site (`docs/`,
`mkdocs.yml`) when they change.

The site deploys to **Azure Static Web Apps** (static `dist/` upload, `skip_app_build: true`):

- `.github/workflows/deploy-app-dev.yml` deploys on every push to `main` (and manually). It runs
  `scripts/add-noindex-header.mjs` so the dev site is never indexed.
- `.github/workflows/deploy-app-preview.yml` deploys each pull request to `main` to a preview environment of the dev
  Static Web App (noindex too), comments the URL on the pull request and deletes the preview on close. Forks and
  Dependabot get no token, so they are skipped; never use `pull_request_target`. The `dev` environment must allow the
  branch pattern `refs/pull/*/merge`.
- `.github/workflows/deploy-app-prod.yml` deploys when a GitHub release is published, or manually for an existing
  `v*` release tag. Never add a branch/SHA trigger to it.
- Both jobs declare `environment: dev` / `environment: prod`. Per environment they read the **secret**
  `AZURE_STATIC_WEB_APPS_API_TOKEN` (the Static Web App's deployment token — dev and prod differ, so it is never a
  repository-level secret) and the **variable** `SITE_URL` (public URL; shown on the deployment and passed to the
  build as `VITE_SITE_URL`). The environments, secrets and variables are created per repository — see the
  "Creating a new website" guide in the Confluence Guidance Documents.
- Azure resources, DNS and custom domains live in `bit-and-byte-ideas/platform-foundation`, not in this repo.
- `public/staticwebapp.config.json` holds the security headers (strict CSP: no inline scripts or styles,
  same-origin only, plus Cloudflare Web Analytics in `script-src` and `connect-src`, and
  `frame-src https://www.google.com https://bookings.cloud.microsoft` for the contact page's opt-in Google Maps
  embeds and the appointments page's Microsoft Bookings calendar), cache headers, the real-404 mapping and the `navigationFallback` that serves `index.html` for client-side routes in
  both languages. Extend `script-src`/`connect-src`/`img-src`/`frame-src` deliberately when adding a third-party
  origin.
- Workflow actions are pinned to commit SHAs (Dependabot, `.github/dependabot.yml`, bumps SHA and version comment).
  Keep `permissions: contents: read` and `persist-credentials: false`.

## Documentation

Technical documentation is a Backstage TechDocs site: `docs/` and `mkdocs.yml`, registered by `catalog-info.yaml`.
Markdown follows `.markdownlint.json`. The `docs-manager` agent (`.claude/agents/`) keeps it in step with the code;
the `unit-tester` agent writes and runs unit tests.
