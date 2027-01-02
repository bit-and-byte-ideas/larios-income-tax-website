# Adding a Service

A service is defined once in the catalog and appears on the home page, the services list and its own detail page. This
guide lists every file a new service touches. The catalog itself is described in [Services Catalog](../features/services.md).

## Steps

1. **Add the message keys in English.** In `src/i18n/messages.en.ts`, add `services.<id>.title`,
   `services.<id>.imageAlt`, `services.<id>.brief` and `services.<id>.description`. Add a duration key
   (`services.duration.*`) if none of the existing ones fits.

   ```typescript
   'services.my-service.title': 'My Service',
   'services.my-service.imageAlt': 'What the image shows, in one sentence.',
   'services.my-service.brief': 'One or two sentences for the services list.',
   'services.my-service.description': 'Three to five sentences for the detail page.',
   ```

2. **Add the same keys in Spanish.** In `src/i18n/messages.es.ts`, add the Spanish text for each key. A missing key
   fails `pnpm typecheck`.

3. **Add the catalog entry.** In `BUSINESS_SERVICES` in `src/shared/constants/services.constants.ts`, add an object with
   `id`, `image`, `imagePosition`, `duration` and `featured`. The `id` must match the message keys, and
   TypeScript enforces this.

   ```typescript
   {
     id: 'my-service',
     image: '/assets/images/my-service.avif',
     imagePosition: '50% 50%',
     duration: 'services.duration.45min',
     featured: false,
   },
   ```

   Set `featured: true` only if the service should appear on the home page. Add `immigration: true` for any immigration
   service, so the page shows the required disclosure.

4. **Add the image.** Save it as `public/assets/images/<id>.avif` (1536 × 1024). Then set `imagePosition` so that the
   subject stays in frame in the wide card on `/services`. Make the smaller copies that the pages offer in `srcset`:

   ```sh
   scripts/make-image-variants.sh public/assets/images/<id>.avif 384 768
   ```

   The script uses `sips`, so it runs on macOS. `pnpm test` fails until `<id>-384.avif` and `<id>-768.avif` exist.

5. **Add the SEO metadata.** Add an entry for the id to `SERVICE_METADATA` in
   `src/features/services/pages/ServiceDetailPage.tsx`, with a title, a description and keywords for `en-US` and for
   `es-MX`. The record is typed against the service ids, so `pnpm typecheck` fails until the entry exists.

6. **Register the page for tests.** Add the id to `SERVICE_IDS` in `e2e/routes.ts`. The end-to-end suite then checks the
   new page in both languages.

7. **Add the sitemap entries.** Add the English and Spanish URLs (`/services/<id>` and `/es/services/<id>`) to
   `public/sitemap.xml`. Give each `<url>` the two `xhtml:link` hreflang alternates, as the other entries have.
   `pnpm test` fails until the sitemap matches the catalog.

8. **Check the wording.** Read the text against [Compliance](compliance.md). If the image is not made with AI, or
   shows a real person, read "AI-Generated Images" there first: the notice on the page says no real person is shown.

9. **Check it.**

   ```bash
   pnpm typecheck
   pnpm test
   pnpm build
   pnpm preview     # then open /services/my-service and /es/services/my-service
   pnpm test:e2e
   ```

10. **Update the docs.** Add the service to the table in [Services Catalog](../features/services.md).

## Next Steps

- [Adding Translations](adding-translations.md): the translation workflow used in step 1 and step 2
- [Testing](testing.md): what the end-to-end suite checks
