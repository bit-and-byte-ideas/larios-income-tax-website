# Compliance

This guide lists the privacy, advertising and disclosure rules the website follows, and what to update when you change
it. It is engineering guidance, not legal advice. Have a lawyer review changes to the privacy policy, the
terms and conditions or the disclosures.

## Privacy

The site sets no cookies, stores nothing in the browser and has no forms. That is why it has no cookie banner.
`e2e/privacy.spec.ts` checks every page for cookies, browser storage and third-party requests.

Cloudflare Web Analytics is the only third party that loads without a click. It runs on every page, without a consent
prompt, because Cloudflare states that it uses no cookies or browser storage and does not fingerprint visitors. The
privacy policy discloses it. This exception does not cover other tools. See [Web Analytics](../features/analytics.md).

The privacy policy is at `/privacy` and `/es/privacy`, and the footer links to it on every page. Its text is in
`src/features/privacy/privacy-policy.content.ts`.

Before you add a form, cookie, analytics tool, booking tool or embed:

1. Update the policy in both languages: what is collected, why, and who receives it.
2. Change `PRIVACY_EFFECTIVE_DATE` in the same file.
3. Load the third party only after the visitor asks for it, as `OfficeMap` does on the contact page. For tracking
   that is not needed to run the site, ask for consent first.
4. Add the exact origin to the Content Security Policy. See [Azure Configuration](../reference/azure-config.md).
5. Update `e2e/privacy.spec.ts` to describe the new behavior.

Do not ask visitors to send Social Security numbers, passport numbers or identity documents by email or WhatsApp.

## Terms and Conditions

The terms are at `/terms` and `/es/terms`, and the footer links to them on every page. Their text is in
`src/features/terms/terms.content.ts`. They cover the use of the website. The written agreement for each service covers
the work done for a client.

- Change both languages together, and update `TERMS_EFFECTIVE_DATE` in the same file.
- Update the terms when the site starts to take payments, list fees, offer accounts or use another booking tool.
- Do not add a fee, refund, cancellation, arbitration or liability rule that the business has not approved.

## Immigration Services

California regulates immigration consultants who are not attorneys. Services marked `immigration: true` in
`BUSINESS_SERVICES` show the `ImmigrationDisclosure` notice above the description. The footer shows it on every page.

- Keep the "We are not attorneys" statement, in the same language as the page.
- Describe help with forms, translation and documents. Do not offer legal advice, strategy or eligibility opinions.
- Do not promise or suggest an outcome, faster processing or special influence.
- Never use "notario" or "notario público".
- Do not mention the immigration consultant bond unless a lawyer has approved the wording.

## Tax Services

- Do not promise a refund amount or date. Refund timing must match what the IRS publishes.
- Call a refund advance a loan. Do not call it a refund or a "rapid refund".
- Do not say or suggest that the IRS approves or endorses the business.
- Capitalize "Direct Deposit".

## Accessibility

The target is WCAG 2.2 level AA. Keep text contrast at 4.5:1 or higher. A control's accessible name must include its
visible text and be in the page's language.

## Automated Checks

| Check                                           | What it catches                                                   |
| ----------------------------------------------- | ----------------------------------------------------------------- |
| `src/i18n/messages.test.ts`                     | Banned claims, such as guaranteed refunds or "notario"            |
| `src/features/services/pages/*.test.tsx`        | A missing notice on immigration services, and banned search text  |
| `src/shared/components/footer/Footer.test.tsx`  | A missing footer disclosure, privacy link or terms link           |
| `src/features/terms/pages/TermsPage.test.tsx`   | Missing disclosures or banned claims in the terms                 |
| `e2e/privacy.spec.ts`                           | Cookies, storage or an unexpected third party                     |

The checks catch known wording only. Read new text against this guide.

## Sources

- California Business and Professions Code, immigration consultants:
  [section 22442.2](https://california.public.law/codes/business_and_professions_code_section_22442.2) (advertising) and
  [section 22442.3](https://california.public.law/codes/business_and_professions_code_section_22442.3) ("notario")
- California Business and Professions Code, online privacy policies:
  [section 22575](https://california.public.law/codes/business_and_professions_code_section_22575)
- [IRS Publication 1345](https://www.irs.gov/pub/irs-pdf/p1345.pdf): advertising standards for e-file providers
- [Ley Federal de Protección de Datos Personales en Posesión de los Particulares](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf):
  Mexico's privacy law

## Next Steps

- [Web Analytics](../features/analytics.md): the Cloudflare snippet and what it collects
- [Adding a Service](adding-services.md): where to set the `immigration` flag
- [Contact Page](../features/contact.md): how the map waits for the visitor
- [Online Booking](../features/booking.md): how the booking calendar waits for the visitor
