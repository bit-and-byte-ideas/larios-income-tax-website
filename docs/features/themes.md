# Styling and Themes

Global styles and design tokens live in `src/index.css` as CSS custom properties. Each component has its own plain CSS
file. The project does not use a CSS framework or a UI component library.

## Design Tokens

Tokens are defined on `:root`. Components use them through `var(--token-name)`.

| Token                                             | Purpose                                |
| ------------------------------------------------- | -------------------------------------- |
| `--color-primary-text`, `--color-secondary-text`  | Body and muted text                    |
| `--color-background`                              | Page background                        |
| `--color-primary`                                 | Primary accent                         |
| `--color-accent-beige`, `--color-accent-tan`      | Decorative accents                     |
| `--color-accent-light`, `--color-accent-dark`     | Light and dark accent surfaces         |
| `--color-link`, `--color-link-hover`              | Links                                  |
| `--color-button-text`                             | Text on raised buttons                 |
| `--font-primary`, `--font-heading`, `--font-body` | Font stacks (Roboto)                   |
| `--max-width-container`                           | Maximum width of `.container` (1200px) |
| `--spacing-xs` to `--spacing-xl`                  | Spacing scale (0.5rem to 4rem)         |

## Palettes

`src/index.css` defines three palettes, each as a block keyed on the `data-theme` attribute of `<html>`:

| Palette      | Selector                          | Look                         |
| ------------ | --------------------------------- | ---------------------------- |
| Classic      | `:root`, `[data-theme='classic']` | Warm beige and tan (default) |
| Professional | `[data-theme='professional']`     | Navy, teal and green         |
| Luxury       | `[data-theme='luxury']`           | Black and gold               |

Nothing in `src/` sets `data-theme` today, so the site always renders the classic palette. To preview another palette,
set the attribute in the browser console:

```javascript
document.documentElement.dataset.theme = 'luxury';
```

Removing the attribute (`delete document.documentElement.dataset.theme`) returns to the classic palette.

!!! note
    The palettes are not wired to a switcher. Adding one means setting `data-theme` from a component or a
    preference store. Do not add the attribute in `index.html` unless the whole site should use that palette.

## Conventions

- **Scoped selectors.** A component's CSS file prefixes its selectors with the component's root class, such as
  `.services-page .service-card`, so rules do not leak between components.
- **Shared values first.** Put colors, fonts and spacing in the tokens. Use a literal value only for one-off layout.
- **No inline scripts or styles.** The Content Security Policy allows only same-origin stylesheets and scripts. See
  [Azure Configuration](../reference/azure-config.md).
- **Roboto is self-hosted.** `src/main.tsx` imports the `@fontsource/roboto` weights 300, 400, 500, 600 and 700. Google
  Fonts are not used because the policy blocks them.

## Next Steps

- [Architecture](../architecture/index.md): where styles fit in the app
- [Azure Configuration](../reference/azure-config.md): the policy that constrains styles and scripts
