# Azure Deployment

The site is hosted on Azure Static Web Apps. This repository builds the app and uploads `dist/`. Azure resources, DNS and
custom domains are managed in the `bit-and-byte-ideas/platform-foundation` repository.

## How a Deploy Works

1. The workflow installs dependencies, runs lint, build and tests, and builds the app into `dist/`.
2. The deploy step uploads `dist/` to the Static Web App with `skip_app_build: true`, so Azure does not build again.
3. The app's `staticwebapp.config.json` (copied from `public/` into `dist/`) applies the headers and routing. See
   [Azure Configuration](../reference/azure-config.md).

## One-Time Setup per Environment

Do this for `dev` and for `prod`:

1. Provision the Static Web App in `platform-foundation` and copy its deployment token.
2. In the repository, go to **Settings > Environments** and create the environment.
3. Add the secret `AZURE_STATIC_WEB_APPS_API_TOKEN` with the deployment token. Keep it in the environment, not at the
   repository level.
4. Add the variable `SITE_URL` with the public URL, for example `https://lariosincometax.com`.
5. On `prod` only, add required reviewers.

The team's "Creating a new website" guide in the Confluence Guidance Documents has the full checklist.

## Deploying

| Environment | How                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------ |
| Dev         | Push to `main`, which runs automatically. Or run `deploy-app-dev` manually.                |
| Prod        | Publish a GitHub release with a `v*` tag. Or run `deploy-app-prod` manually with that tag. |

## Checklist After a Deploy

- [ ] The home page loads at `/` and `/es/`.
- [ ] The contact page shows the San Diego office at `/contact` and the Tijuana office at `/es/contact`.
- [ ] A missing image returns 404 (for example, `/assets/images/missing.avif`).
- [ ] An unknown page such as `/no-such-page` shows "Page not found".
- [ ] Response headers include the Content Security Policy and `X-Frame-Options`. Check them with
  `curl -I https://<site>/`.
- [ ] On dev only: `X-Robots-Tag: noindex, nofollow` is present.

## Troubleshooting

- **The deploy step fails with an authentication error.** The `AZURE_STATIC_WEB_APPS_API_TOKEN` in that environment is
  missing or belongs to a different Static Web App. Dev and prod have different tokens.
- **A valid page shows "Page not found".** Check that the route exists in `src/App.tsx`. Check the production build
  locally with `pnpm build && pnpm preview`.
- **The contact map is blank.** The map URL is not from `https://www.google.com`, so the page shows `about:blank`
  instead of the embed. See [Contact Page](../features/contact.md).

## Next Steps

- [CI and Deployment](ci-cd.md): the workflows in detail
- [Azure Configuration](../reference/azure-config.md): headers, caching and the 404 mapping
