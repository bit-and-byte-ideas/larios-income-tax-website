# Larios Income Tax Website

A bilingual (English and Spanish) website for Larios Income Tax and Immigration, covering tax preparation, immigration
services and translations. It is a React 19 + Vite single-page app, deployed to Azure Static Web Apps.

**Business:** Larios Income Tax | **Location:** 3317 El Cajon Blvd, San Diego, CA 92104 | **Phone:** +1 (619) 972-3350

## Prerequisites

- [Node.js](https://nodejs.org/) 24
- [pnpm](https://pnpm.io/), pinned by the `packageManager` field in `package.json`. Enable it with
  `corepack enable pnpm`.
- [pre-commit](https://pre-commit.com/) for the git hooks: `brew install pre-commit` or `pipx install pre-commit`

## Quick Start

```bash
git clone https://github.com/bit-and-byte-ideas/larios-income-tax-website.git
cd larios-income-tax-website
pnpm install
pre-commit install --hook-type pre-commit --hook-type commit-msg
pnpm dev
```

Open <http://localhost:5173/> for English and <http://localhost:5173/es/> for Spanish.

## Commands

| Command                | What it does                                                      |
| ---------------------- | ----------------------------------------------------------------- |
| `pnpm dev`             | Start the Vite dev server with HMR.                               |
| `pnpm build`           | Type-check (`tsc -b`) and build the production bundle to `dist/`. |
| `pnpm preview`         | Serve the built `dist/` locally with the production headers.      |
| `pnpm lint`            | Run ESLint across the repository.                                 |
| `pnpm typecheck`       | Type-check only (`tsc -b`).                                       |
| `pnpm test`            | Run the Vitest unit suite once.                                   |
| `pnpm test:watch`      | Run Vitest in watch mode.                                         |
| `pnpm test:e2e`        | Run the Playwright end-to-end suite against the build.            |
| `pnpm test:e2e:report` | Open the last Playwright HTML report.                             |

The full list, with setup and variant commands, is in [Commands](docs/reference/commands.md).

## Testing

- **Unit tests** use Vitest, jsdom and Testing Library. Test files sit next to the code as `*.test.ts(x)` under `src/`.
- **End-to-end tests** use Playwright. They run against the production build on port 4173 and cover Chromium, Pixel 7
  and iPhone 14 viewports. Install the browsers once with `pnpm exec playwright install --with-deps chromium webkit`,
  then run `pnpm build && pnpm test:e2e`. Set `E2E_BASE_URL` to test a deployed site.

See [Testing](docs/guides/testing.md) for details.

## Internationalization

One build serves both languages. The URL selects the language: `/` is English (en-US) and `/es/` is Spanish (es-MX).
Text lives in `src/i18n/messages.en.ts` and `src/i18n/messages.es.ts`. The Spanish catalog is typed against the English
keys, so a missing translation fails `pnpm typecheck`. The contact page shows the San Diego office in English and the
Tijuana office in Spanish.

See [Internationalization](docs/architecture/i18n.md) and [Adding Translations](docs/guides/adding-translations.md).

## Deployment

The site deploys to [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/) through three GitHub
Actions workflows:

| Workflow                 | Trigger                                                   | GitHub environment |
| ------------------------ | --------------------------------------------------------- | ------------------ |
| `deploy-app-dev.yml`     | every push to `main`, or manually                         | `dev`              |
| `deploy-app-preview.yml` | pull request to `main` (temporary preview site)           | `dev`              |
| `deploy-app-prod.yml`    | a GitHub release is published, or manually for a `v*` tag | `prod`             |

Each GitHub environment needs the secret `AZURE_STATIC_WEB_APPS_API_TOKEN` (its Static Web App's deployment token) and
the variable `SITE_URL`. Azure resources, DNS and custom domains are managed in `bit-and-byte-ideas/platform-foundation`.

See [CI and Deployment Workflows](docs/guides/ci-cd.md), [Azure Deployment](docs/guides/azure-deployment.md) and
[Azure Configuration](docs/reference/azure-config.md).

## Technology Stack

- React 19 and TypeScript 7, built with Vite 8
- react-router 8
- Vitest, Testing Library and Playwright
- ESLint, commitlint and pre-commit
- Azure Static Web Apps

## Documentation

The documentation is a TechDocs site in [`docs/`](docs/index.md), built with MkDocs. Start with:

- [Getting Started](docs/getting-started/index.md): prerequisites and the quick start
- [Architecture](docs/architecture/index.md): how the app is built
- [Features](docs/features/index.md): pages, the services catalog, the contact page and SEO
- [Guides](docs/guides/adding-services.md): adding services and translations, testing, code quality and deployment
- [Reference](docs/reference/commands.md): commands and Azure configuration

To preview the documentation locally, install `mkdocs-techdocs-core` and run `mkdocs serve`. See
[TechDocs Setup](TECHDOCS_SETUP.md).

## Contributing

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/). commitlint checks them through a
git hook. The pre-commit hooks run ESLint on staged files, `pnpm typecheck` and `pnpm test`. Do not bypass them with
`--no-verify`. See [Code Quality](docs/guides/code-quality.md).

## License

Released under the MIT License. See [LICENSE](LICENSE).
