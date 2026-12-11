# Adding Translations

All UI text is in two catalogs. Every English key must have a Spanish value, and the type system enforces it. This guide
covers adding new text and fixing existing text.

## Adding New Text

1. **Add the English string.** In `src/i18n/messages.en.ts`, add a key to the matching group. Keys are dotted, such as
   `nav.services` or `contactSection.heading`.

   ```typescript
   // src/i18n/messages.en.ts
   'contactSection.callUs': 'Call us today',
   ```

2. **Add the Spanish string.** In `src/i18n/messages.es.ts`, add the same key with its translation.

   ```typescript
   // src/i18n/messages.es.ts
   'contactSection.callUs': 'Llámenos hoy',
   ```

3. **Use the key in the component.** Call `useTranslate()` and pass the key to `t`.

   ```tsx
   const t = useTranslate();
   return <p>{t('contactSection.callUs')}</p>;
   ```

4. **Check both languages.** Run `pnpm typecheck`, which fails on a missing Spanish key, then `pnpm test`,
   which checks the catalogs for empty values. Open `pnpm dev` at `/` and at `/es/` to see the text in context.

If the text includes a link, build the URL with `useLocalizedPath()` so that it stays in the current language:

```tsx
const localize = useLocalizedPath();
return <Link to={localize('/contact')}>{t('nav.contact')}</Link>;
```

## Changing Existing Text

Edit the value in the catalog for the language you are changing. For example, to change the Spanish wording, edit only
`messages.es.ts`. Changing an English value in `messages.en.ts` does not affect Spanish.

## Writing Guidelines

- Keep each sentence in one key. The system does not interpolate values or handle plurals, so do not build sentences
  from pieces.
- Keep the key names in the same group as the component that uses them.
- Use `\n` for a line break in a value, as the hero title does.

## Next Steps

- [Internationalization](../architecture/i18n.md): how locales, catalogs and hooks fit together
- [Adding a Service](adding-services.md): the service text keys
