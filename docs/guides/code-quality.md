# Code Quality

Quality checks run in three places: the pre-commit hooks on each commit, the CI workflow on each push and pull request,
and by hand while you work. All of them call the scripts in `package.json`.

## Checks

| Command          | What it does                                                                                          |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| `pnpm lint`      | ESLint with the flat config in `eslint.config.js` across the repository                               |
| `pnpm typecheck` | `tsc -b` over the project references (`tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.e2e.json`) |
| `pnpm test`      | Vitest unit tests, once                                                                               |
| `pnpm build`     | `tsc -b`, then the Vite production build                                                              |

ESLint uses `@eslint/js` recommended, `typescript-eslint` recommended, `eslint-plugin-react-hooks` and the
`eslint-plugin-react-refresh` Vite preset. Rules are not type-aware.

typescript-eslint does not support TypeScript 7.0, so `package.json` installs two TypeScript packages:

- `@typescript/native` (`npm:typescript@~7.0.2`) is TypeScript 7. Its `tsc` runs `pnpm typecheck` and `pnpm build`.
- `typescript` (`npm:@typescript/typescript6@~6.0.2`) is the TypeScript 6 JavaScript API. typescript-eslint loads
  it as its `typescript` peer dependency.

Keep both until typescript-eslint supports TypeScript 7. `pnpm peers check` reports `@typescript/native` 7.0.2 as an
unmet optional peer of `@typescript-eslint/typescript-estree`, which wants 7.1 for its experimental `tsgo` backend.
The project does not use that backend, so the warning is expected.

## TypeScript Rules

The TypeScript configuration is strict in ways that matter day to day:

- `verbatimModuleSyntax`: type-only imports must use `import type`.
- `noUnusedLocals` and `noUnusedParameters`: unused symbols fail the build.
- `erasableSyntaxOnly`: no `enum`, `namespace` or parameter properties. Use plain unions and objects.

## Commit Messages

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/). `commitlint` checks them with
`@commitlint/config-conventional`:

```text
feat: add the ITIN service to the catalog
fix(contact): keep the Mexico office on the Spanish page
chore: update dependencies
```

## Pre-commit Hooks

The hooks are defined in `.pre-commit-config.yaml`. Install them once after cloning:

```bash
pre-commit install --hook-type pre-commit --hook-type commit-msg
```

| Stage        | Runs                                                                            |
| ------------ | ------------------------------------------------------------------------------- |
| `commit-msg` | `commitlint`, which validates the message                                       |
| `pre-commit` | `eslint --fix` on staged JS and TS files, then `pnpm typecheck` and `pnpm test` |

Lint is the one check that differs between the hooks and CI. The hook fixes staged files, and CI runs `pnpm lint` on the
whole repository as the backstop. Both use the same ESLint config, so anything the hook fixes passes CI.

!!! warning
    Do not bypass the hooks with `--no-verify`. The repository's Claude Code hook blocks that flag. Fix the failure the
    hook reports instead.

## Type-Aware Lint Rules

ESLint rules are not type-aware by default. To turn them on, replace `tseslint.configs.recommended` with
`tseslint.configs.recommendedTypeChecked` (or `strictTypeChecked`) in `eslint.config.js` and point the parser at the
TypeScript projects:

```js
languageOptions: {
  parserOptions: {
    project: ['./tsconfig.node.json', './tsconfig.app.json', './tsconfig.e2e.json'],
    tsconfigRootDir: import.meta.dirname,
  },
},
```

## React Compiler

The React Compiler is not enabled, because it slows down development and builds. To add it, follow the
[React Compiler installation guide](https://react.dev/learn/react-compiler/installation).

## Markdown

The Markdown in `docs/` is checked by `markdownlint-cli2` in the TechDocs workflow, not by a hook. Rules are in
`.markdownlint.json`. See [Markdown Style Guide](../markdown-style-guide.md).

## Next Steps

- [Testing](testing.md): unit and end-to-end test details
- [CI and Deployment](ci-cd.md): what the workflows run
