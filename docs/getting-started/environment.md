# Environment Configuration

This page explains which values the build depends on and where they come from. Right now the site needs no
environment variables to build or run.

## Site URL

The public origin is a constant in `src/shared/constants/site.constants.ts`:

```typescript
export const SITE_URL = 'https://www.lariosincometax.com';
```

Canonical, hreflang, Open Graph and JSON-LD URLs are all built from this value.

## Build-Time Variable: VITE_SITE_URL

The deploy workflows read the `SITE_URL` variable of the GitHub environment and pass it to the build as
`VITE_SITE_URL`. Nothing in `src/` reads `import.meta.env.VITE_SITE_URL` yet, so the value has no effect on the built
site. To use it, read the variable in `site.constants.ts` with a fallback:

```typescript
export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://www.lariosincometax.com';
```

!!! warning
    Until that change is made, the dev and prod sites both use the hard-coded production origin in their canonical and
    hreflang tags. Change `SITE_URL` in the code if a different public origin is needed.

## Local .env Files

Vite loads `.env`, `.env.local` and mode-specific files from the project root. Both `.env` and `*.local` are
git-ignored.

The root `.env.example` documents the only variable in use, `VITE_SITE_URL`, which the deploy workflows set and the
app does not read today. Vite exposes only `VITE_`-prefixed variables, and they end up in the public bundle, so never
put secrets in them.

## Tooling Environment

| Setting                           | Where                               | Used by                                                                   |
| --------------------------------- | ----------------------------------- | ------------------------------------------------------------------------- |
| `E2E_BASE_URL`                    | Shell environment                   | `playwright.config.ts`: test a deployed site instead of the local preview |
| `CI`                              | Set automatically in GitHub Actions | Playwright: retries, workers and reporter                                 |
| `AZURE_STATIC_WEB_APPS_API_TOKEN` | GitHub environment secret           | Deploy workflows (see [Azure Deployment](../guides/azure-deployment.md))  |
| `SITE_URL`                        | GitHub environment variable         | Deploy workflows, passed as `VITE_SITE_URL`                               |

## Next Steps

- [Azure Deployment](../guides/azure-deployment.md): setting up the environments and their secrets
- [Azure Configuration](../reference/azure-config.md): headers and routing in `staticwebapp.config.json`
