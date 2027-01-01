# Getting Started

This page lists what you need installed and the shortest path to a running site. The daily workflow is in
[Local Development](development.md).

## Prerequisites

- **Node.js 24.** CI and the dev container both use Node 24.
- **pnpm**, enabled through Corepack. The version is pinned by the `packageManager` field in `package.json`:

    ```bash
    corepack enable pnpm
    ```

- **pre-commit**, for the git hooks. Install it with `brew install pre-commit` or `pipx install pre-commit`.

## Quick Start

```bash
git clone https://github.com/bit-and-byte-ideas/larios-income-tax-website.git
cd larios-income-tax-website
pnpm install
pre-commit install --hook-type pre-commit --hook-type commit-msg
pnpm dev
```

Open the site in your browser:

- English: <http://localhost:5173/>
- Spanish: <http://localhost:5173/es/>

!!! tip
    The repository includes a dev container (`.devcontainer/devcontainer.json`). It enables pnpm and runs
    `pnpm install` on creation, but you still run the `pre-commit install` command once.

!!! note
    The booking calendar on the appointments page does not load from `http://localhost`, because Microsoft Bookings only
    allows HTTPS pages to frame it. See [Online Booking](../features/booking.md).

## Next Steps

- [Local Development](development.md): dev server, both languages and the checks to run before a commit
- [Environment Configuration](environment.md): what the build reads and where the site URL comes from
- [Commands](../reference/commands.md): every script in `package.json`
