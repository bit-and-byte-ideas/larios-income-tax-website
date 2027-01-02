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

The policy says the site does not sell personal information or share it for advertising, has no chatbot and makes no
automated decisions. Change those statements in the same change that makes one of them untrue.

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

## AI-Generated Images

The service images are made with artificial intelligence and show people who do not exist. Since January 1, 2027,
California requires a clear disclosure in an advertisement that prominently features a "synthetic performer": a
human-like figure made with AI that does not depict a real person (SB 1050). The sources we read describe video and
audio advertisements and do not settle whether a still image on a website counts. The site discloses anyway, because
several images show a person in a shirt with the company logo, and a visitor could take that person for staff.

- `AiImageNotice` (`src/shared/components/ai-image-notice/`) shows the `legal.aiImageDisclosure` message. Keep it
  next to the service images on the home page, the services page and every service detail page.
- Keep the statement "No real person is depicted", in the same language as the page. The law asks for wording
  close to "no human performer is depicted".
- The notice covers the service images only. Do not extend it to a photo of real people, such as staff.
- When you add an AI-made image of a person to another page, show the notice there too.
- Do not use AI to make an image or voice of a real person without that person's written consent.
- The terms and conditions repeat the statement in the "Our content" section.

## AI Tools and Automated Decisions

The site has no chatbot, no AI assistant and no automated decision about a visitor, and the privacy policy says so.
Before you add one:

1. Tell the visitor, before the conversation starts, that they are talking to an AI and not a person.
2. Do not let it give tax, legal or immigration advice, or an opinion about eligibility.
3. Update the privacy policy: what the tool collects, who provides it and how long it is kept.
4. Ask a lawyer which California rules apply. See the table below.

## California Laws Reviewed

Last review: January 2, 2027. The review assumes that Larios Income Tax and Immigration is not a "business" under the
California Consumer Privacy Act (CCPA): gross revenue in 2026 of $28,488,750 or less, personal information of fewer
than 100,000 California residents or households, and no income from selling or sharing personal information. The
owner must confirm this. If it stops being true, the CCPA rows below apply and the privacy policy needs CCPA notices.

| Law                                                    | In force     | Applies to                                    | This site                                   |
| ------------------------------------------------------ | ------------ | --------------------------------------------- | ------------------------------------------- |
| CalOPPA (Bus. & Prof. Code 22575)                      | Already      | Any site that collects personal information   | Applies. The privacy policy covers it       |
| Immigration consultants (Bus. & Prof. Code 22440)      | Already      | Non-attorney immigration consultants          | Applies. See Immigration Services above     |
| SB 1050, synthetic performers in advertising           | Jan 1, 2027  | Anyone who publishes such an advertisement    | Treated as applying. See the section above  |
| CCPA revenue threshold, now $28,488,750                | Jan 1, 2027  | Sets who is a CCPA business                   | Assumed below it                            |
| SB 923, wider deletion right and online request form   | Jan 1, 2027  | CCPA businesses                               | Not a CCPA business                         |
| CCPA rules on automated decision-making technology     | Jan 1, 2027  | CCPA businesses that use it for big decisions | Not a CCPA business, and no such tool       |
| CCPA risk assessments and cybersecurity audits         | 2026 to 2030 | CCPA businesses above set risk or size levels | Not a CCPA business                         |
| AB 566, opt-out signal setting in browsers             | Jan 1, 2027  | Browser makers                                | No duty. The policy already covers signals  |
| AB 2561, apps must not undo a user's privacy settings  | Jan 1, 2027  | Operating systems and apps with such settings | The site has no privacy settings            |
| SB 690, website tracking suits under the wiretap law   | Jan 1, 2027  | Limits who can sue over website tracking      | No duty. The site has no trackers           |
| AB 883 and the Delete Act                              | Jan 1, 2027  | Data brokers                                  | Not a data broker                           |
| SB 243, companion chatbots                             | Jan 1, 2026  | Operators of companion chatbots               | No chatbot                                  |
| Bot disclosure law (Bus. & Prof. Code 17941)           | Already      | Bots that sell to or influence people online  | No bot                                      |
| SB 942 and AB 853, AI Transparency Act                 | Aug 2, 2026  | Makers of generative AI tools, big platforms  | The site uses such images, it makes no tool |
| AB 2013, training data transparency                    | Jan 1, 2026  | Developers of generative AI systems           | Not a developer                             |

The review used law firm and news summaries, because the official pages were not reachable when it was done. Check the
text of each law, or ask a lawyer, before you rely on a row. Review the table again each January, and before the site
adds a form, an account, a chatbot, advertising trackers or a new kind of image.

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
| `src/features/**/pages/*.test.tsx`              | A missing AI image notice on the home and services pages          |
| `src/features/privacy/pages/*.test.tsx`         | A missing "no sale, no chatbot" statement in the policy           |

The checks catch known wording only. Read new text against this guide.

## Sources

- California Business and Professions Code, immigration consultants:
  [section 22442.2](https://california.public.law/codes/business_and_professions_code_section_22442.2) (advertising) and
  [section 22442.3](https://california.public.law/codes/business_and_professions_code_section_22442.3) ("notario")
- California Business and Professions Code, online privacy policies:
  [section 22575](https://california.public.law/codes/business_and_professions_code_section_22575)
- California SB 1050 (2026), synthetic performers in advertising, and the California Consumer Privacy Act, Civil Code
  section 1798.100 and following: search for the bill or section at
  [California Legislative Information](https://leginfo.legislature.ca.gov/)
- [California Privacy Protection Agency](https://privacy.ca.gov/): CCPA thresholds, regulations and yearly changes
- [IRS Publication 1345](https://www.irs.gov/pub/irs-pdf/p1345.pdf): advertising standards for e-file providers
- [Ley Federal de Protección de Datos Personales en Posesión de los Particulares](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf):
  Mexico's privacy law

## Next Steps

- [Web Analytics](../features/analytics.md): the Cloudflare snippet and what it collects
- [Adding a Service](adding-services.md): where to set the `immigration` flag
- [Contact Page](../features/contact.md): how the map waits for the visitor
- [Online Booking](../features/booking.md): how the booking calendar waits for the visitor
