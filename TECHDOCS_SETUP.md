# TechDocs Setup

This repository publishes its documentation as a Backstage TechDocs site. TechDocs builds the Markdown in `docs/` with
MkDocs, and `catalog-info.yaml` registers the site in the Backstage catalog. The pages themselves are indexed in
[`docs/index.md`](docs/index.md).

## File Layout

```text
.
├── mkdocs.yml                  # MkDocs site config: nav, theme, extensions, TechDocs plugin
├── catalog-info.yaml           # Backstage component (techdocs-ref: dir:.)
├── TECHDOCS_SETUP.md           # This file
└── docs/
    ├── .pages                  # Placeholder for awesome-pages ordering (not used by TechDocs)
    ├── index.md                # Documentation home
    ├── project-info.md         # Business and project background
    ├── markdown-style-guide.md # Markdown rules enforced by markdownlint
    ├── getting-started/
    │   ├── index.md            # Prerequisites and quick start
    │   ├── development.md      # Dev server, checks, adding a page
    │   └── environment.md      # Build-time variables and the site URL
    ├── architecture/
    │   ├── index.md            # Component tree and key decisions
    │   ├── project-structure.md
    │   └── i18n.md             # Locales, message catalogs, hooks
    ├── features/
    │   ├── index.md            # Pages and shared behavior
    │   ├── services.md         # Services catalog
    │   ├── contact.md          # Contact page and office selection
    │   ├── seo.md              # Head metadata, hreflang, structured data
    │   └── themes.md           # Design tokens and palettes
    ├── guides/
    │   ├── adding-services.md
    │   ├── adding-translations.md
    │   ├── testing.md
    │   ├── code-quality.md
    │   ├── ci-cd.md            # Workflows and environments
    │   └── azure-deployment.md
    └── reference/
        ├── commands.md
        └── azure-config.md     # staticwebapp.config.json: routing, headers, CSP
```

When you add, rename or remove a page, update `mkdocs.yml` (`nav`) and the list in `docs/index.md` in the same change.

## Configuration

### mkdocs.yml

- `nav` defines the sidebar order. Every page under `docs/` should appear here.
- `theme` uses Material for MkDocs with the brown and amber palette.
- `markdown_extensions` enables admonitions (`!!! note`), code highlighting, tabs and tables.
- `plugins` enables `search` and `techdocs-core`.
- `extra.project` holds the name, type, framework and deployment shown in the TechDocs metadata.

### catalog-info.yaml

- `metadata.annotations["backstage.io/techdocs-ref"]` is `dir:.`, so Backstage builds the docs from this repository.
- `metadata.description`, `metadata.tags` and `spec` describe the component in the catalog.

## Local Preview

Use Python 3.11 or later:

```bash
python3 -m venv .venv               # .venv/ is git-ignored
source .venv/bin/activate
pip install mkdocs-techdocs-core
mkdocs serve                        # http://localhost:8000
```

Build once and fail on any warning, the same way CI does:

```bash
mkdocs build --strict               # writes site/, which is git-ignored
```

## Checks in CI

The `techdocs.yml` workflow runs when `docs/**`, `mkdocs.yml` or `catalog-info.yaml` change:

1. Parses `mkdocs.yml` and `catalog-info.yaml` as YAML.
2. Runs `mkdocs build --strict`.
3. Checks that every relative Markdown link in `docs/` points to an existing file. Anchors are not checked.
4. Runs `markdownlint-cli2 "docs/**/*.md"` with `.markdownlint.json`.

Run the markdown check locally with:

```bash
npx --yes markdownlint-cli2 "docs/**/*.md" README.md TECHDOCS_SETUP.md
```

!!! note
    Links from `docs/` to files outside `docs/` (the README, `CLAUDE.md`, source files) must use full GitHub URLs. MkDocs
    in strict mode resolves only the files inside `docs/`.

## Backstage Registration

Register the component in Backstage by giving the catalog the URL of `catalog-info.yaml` on the `main` branch (use the
register-existing-component option in the Backstage UI, or your catalog's location import):

```text
https://github.com/bit-and-byte-ideas/larios-income-tax-website/blob/main/catalog-info.yaml
```

Once the component is registered, its documentation is available from the component's **Docs** tab. The TechDocs
annotation (`backstage.io/techdocs-ref: dir:.`) tells the builder to read the site from this repository.

## Troubleshooting

- **`mkdocs build --strict` fails on a nav warning.** A page is listed in `nav` but does not exist, or a page exists
  but is missing from `nav`. Fix the path in `mkdocs.yml`.
- **A link is broken in the CI link check.** The path is relative to the file that contains the link. Check the file
  name and the `../` depth.
- **The page does not appear in Backstage.** Confirm the annotation in `catalog-info.yaml`, that the component is
  registered, and that the TechDocs build for the component succeeded.

## Resources

- [TechDocs documentation](https://backstage.io/docs/features/techdocs/)
- [MkDocs documentation](https://www.mkdocs.org/)
- [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
