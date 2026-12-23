# CI and Deployment Workflows

The GitHub Actions workflows lint, build, test and deploy the site, and validate this documentation. The table lists
each workflow and its trigger.

## Workflows

| Workflow                 | Triggers                                                   | What it runs                                                                                                        |
| ------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `ci.yml`                 | Push and pull request to `main`                            | Job `build`: `pnpm lint`, `pnpm build`, `pnpm test`. Job `e2e`: install Playwright browsers, build, `pnpm test:e2e` |
| `deploy-app-dev.yml`     | Push to `main`, or manual run                              | Gate (lint, build, test), then the noindex step, then upload to the dev Static Web App                              |
| `deploy-app-preview.yml` | Pull request to `main` opened, updated, reopened or closed | Build, then the noindex step, then upload to a preview of the dev Static Web App. On close: delete the preview      |
| `deploy-app-prod.yml`    | Release published, or manual run for an existing `v*` tag  | Gate (lint, build, test), then upload to the prod Static Web App                                                    |
| `techdocs.yml`           | Changes to `docs/**`, `mkdocs.yml` or `catalog-info.yaml`  | YAML validation, `mkdocs build --strict`, internal link check, markdownlint                                         |

All workflows use the pnpm version from the `packageManager` field and Node.js 24.

## Conventions

- **Pinned actions.** Every action is pinned to a commit SHA with a version comment. Dependabot updates the SHA
  (`.github/dependabot.yml`).
- **Least privilege.** Workflows set `permissions: contents: read`, and checkouts use `persist-credentials: false`.
- **Frozen installs.** CI runs `pnpm install --frozen-lockfile`.
- **One gate.** The dev and prod deploys run the same `lint`, `build` and `test` scripts as CI, so a deploy never skips
  a check. A preview only builds, because `ci.yml` runs all three on the same pull request.

## Environments and Secrets

The deploy workflows use a GitHub environment, `dev` (also for previews) or `prod`. Each environment provides:

| Kind     | Name                              | Purpose                                                        |
| -------- | --------------------------------- | -------------------------------------------------------------- |
| Secret   | `AZURE_STATIC_WEB_APPS_API_TOKEN` | Deployment token of that environment's Static Web App          |
| Variable | `SITE_URL`                        | Public URL of the site, passed to the build as `VITE_SITE_URL` |

The app does not read `VITE_SITE_URL` yet. See [Environment Configuration](../getting-started/environment.md).

## Dev Deploy

`deploy-app-dev.yml` runs `scripts/add-noindex-header.mjs` after the build. The script adds
`X-Robots-Tag: noindex, nofollow` to `dist/staticwebapp.config.json`, so the dev site stays out of search results.
Manual runs can deploy a feature branch to dev for a check on the real URL.

## Pull Request Previews

`deploy-app-preview.yml` gives each pull request to `main` its own copy of the site, in a preview environment of the
dev Static Web App. It never uses the prod token.

- **URL.** The deploy action comments it on the pull request. It stays the same for the life of the pull request.
- **Indexing.** Previews are public, so the workflow runs the same noindex script as dev.
- **Site URL.** The build gets the `SITE_URL` of `dev`, the same as the deploy that follows the merge.
- **Forks and Dependabot.** These pull requests do not receive the token, so the jobs are skipped. `ci.yml` still checks
  them. Do not switch to `pull_request_target`, which would run their code with the token.
- **Deployment history.** `deployment: false` keeps previews out of the history of the `dev` environment.
- **Limit.** The dev app is on the Free plan, which allows three previews at a time.

See [Azure Deployment](azure-deployment.md) for the setup and troubleshooting.

## Prod Deploy

`deploy-app-prod.yml` deploys when a GitHub release is published. A manual run must name an existing `v*` tag, so a
branch or commit cannot be deployed to production. Add required reviewers to the `prod` environment so each deploy needs
an approval.

## TechDocs Validation

`techdocs.yml` checks this documentation:

1. Both YAML files parse.
2. `mkdocs build --strict` succeeds. Any warning fails the build.
3. Every relative link in `docs/**/*.md` resolves to an existing file.
4. `markdownlint-cli2 "docs/**/*.md"` passes.

## Next Steps

- [Azure Deployment](azure-deployment.md): setting up the environments
- [Azure Configuration](../reference/azure-config.md): the headers and routing the deployed site uses
