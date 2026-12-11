# Markdown Style Guide

The Markdown in `docs/` and in the README follows `.markdownlint.json`. The TechDocs workflow checks `docs/**/*.md`
with `markdownlint-cli2`. Run the same check locally before you open a pull request:

```bash
npx --yes markdownlint-cli2 "docs/**/*.md" README.md TECHDOCS_SETUP.md
```

## Rules That Matter Most

| Rule                | Requirement                                                                        |
| ------------------- | ---------------------------------------------------------------------------------- |
| Line length (MD013) | 120 characters for prose. Code blocks and tables are exempt.                       |
| Headings (MD003)    | ATX style: `# Title`, `## Section`. One H1 per page, and no skipped levels.        |
| Lists (MD004)       | Dash markers: `- item`. Nested lists indent by 2 spaces.                           |
| Code fences (MD040) | Every fenced block names its language: `bash`, `typescript`, `tsx`, `text`.        |
| Code fences (MD046) | Use fenced blocks, not indented ones.                                              |
| Bare URLs (MD034)   | Wrap a URL in angle brackets, as in `<https://example.com>`, or give it link text. |
| Inline HTML (MD033) | Only `<br>`, `<details>` and `<summary>` are allowed.                              |

## Links

- Link to other pages in `docs/` with relative paths, for example `../features/services.md`.
- Link to files outside `docs/` (the README, `CLAUDE.md`, source files) with the full GitHub URL. MkDocs in strict mode
  resolves only files inside `docs/`, so a relative link to the README fails the build.
- Do not link to a heading with `#anchor` unless you have confirmed it builds in strict mode.

## Admonitions

Use MkDocs admonitions for notes, tips and warnings. The body is indented by four spaces:

```markdown
!!! warning
    Do not bypass the hooks with `--no-verify`.
```

## Next Steps

- [Code Quality](guides/code-quality.md): the other checks that run on commit and in CI
- [TechDocs Setup](https://github.com/bit-and-byte-ideas/larios-income-tax-website/blob/main/TECHDOCS_SETUP.md): building
  and validating the documentation site
