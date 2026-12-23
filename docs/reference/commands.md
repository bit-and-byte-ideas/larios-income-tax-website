# Commands

Every command runs with pnpm, and `package.json` is the source of truth. Pass extra arguments after the script name,
for example `pnpm test src/i18n/messages.test.ts`.

## Scripts

| Command                | What it does                                                            |
| ---------------------- | ----------------------------------------------------------------------- |
| `pnpm install`         | Install dependencies from `pnpm-lock.yaml`                              |
| `pnpm dev`             | Start the Vite dev server with HMR at <http://localhost:5173>           |
| `pnpm build`           | Type-check with `tsc -b`, then build the production bundle into `dist/` |
| `pnpm preview`         | Serve `dist/` at <http://localhost:4173> with the production headers    |
| `pnpm lint`            | Run ESLint across the repository                                        |
| `pnpm typecheck`       | Run `tsc -b` without building                                           |
| `pnpm test`            | Run the Vitest unit suite once                                          |
| `pnpm test:watch`      | Run Vitest in watch mode                                                |
| `pnpm test:e2e`        | Run the Playwright suite (run `pnpm build` first)                       |
| `pnpm test:e2e:report` | Open the last Playwright HTML report                                    |

## Setup Commands

| Command                                                            | When to run it                              |
| ------------------------------------------------------------------ | ------------------------------------------- |
| `corepack enable pnpm`                                             | Once per machine, to enable the pinned pnpm |
| `pre-commit install --hook-type pre-commit --hook-type commit-msg` | Once after cloning                          |
| `pnpm exec playwright install --with-deps chromium webkit`         | Once per machine, before the e2e suite      |

## Useful Variants

| Command                                                      | What it does                              |
| ------------------------------------------------------------ | ----------------------------------------- |
| `pnpm test src/path/to/file.test.tsx`                        | Run one unit test file                    |
| `pnpm exec playwright test e2e/contact.spec.ts`              | Run one end-to-end spec                   |
| `pnpm exec playwright test --project=chromium`               | Run one browser project                   |
| `E2E_BASE_URL=https://www.lariosincometax.com pnpm test:e2e` | Run the e2e suite against a deployed site |

!!! note
    Commands from the previous Angular version, such as `npm start`, `npm run start:es`, `npm run build:i18n`,
    `npm run extract-i18n` and `npm run format`, no longer exist. Use the commands above.

## Next Steps

- [Local Development](../getting-started/development.md): how these commands fit into the daily workflow
- [Code Quality](../guides/code-quality.md): the checks the pre-commit hooks run
