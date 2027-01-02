# Architecture

The site is one single-page React application. Both languages are served from the same build, and the URL selects the
locale. This page shows how the pieces connect; the directory layout is in
[Project Structure](project-structure.md).

## Component Tree

```text
main.tsx                  BrowserRouter, font imports, index.css
└── App.tsx
    ├── /es/*             LocaleRoutes (es-MX)
    └── /*                LocaleRoutes (en-US)
        └── LocaleProvider        sets <html lang>
            └── Layout            header, <main>, footer
                ├── HomePage            /  and  /es/
                ├── ServicesPage        /services
                ├── ServiceDetailPage   /services/:id
                ├── ContactPage         /contact
                ├── PrivacyPage         /privacy
                ├── TermsPage           /terms
                └── NotFoundPage        any other path
```

`LocaleRoutes` is mounted twice with the same route list, so every page exists in both languages without duplicated
route definitions.

## Key Decisions

- **One build, two locales.** The locale is derived from the URL (`/es/...` is Spanish). There is no per-locale build
  and no runtime language detection. See [Internationalization](i18n.md).
- **Typed strings.** Message keys come from the English catalog. The Spanish catalog is typed as a complete record, so
  a missing translation fails `pnpm typecheck`.
- **Catalog-driven business data.** Services and office details are constants. Pages read them; they do not hard-code
  them. See [Services Catalog](../features/services.md).
- **Strict Content Security Policy.** Scripts and styles must come from the same origin, and the only framed third
  party is Google Maps, which loads only when the visitor asks for it. Roboto is self-hosted. See [Azure Configuration](../reference/azure-config.md).
- **No CSS framework.** Each component has a plain CSS file. Shared values are CSS custom properties. See
  [Styling and Themes](../features/themes.md).
- **Unknown URLs** fall through to `NotFoundPage` inside the normal layout. It calls `useNoIndex()`, which sets
  `<meta name="robots" content="noindex">`, because the hosting serves these URLs with status 200. An unknown
  service id does the same.

## Next Steps

- [Project Structure](project-structure.md): where each kind of code lives
- [Internationalization](i18n.md): locale rules, message catalogs and hooks
