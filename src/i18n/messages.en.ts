/**
 * English (en-US) UI strings: the source catalog.
 *
 * Every key added here must also be added to `messages.es.ts`; its type makes a
 * missing Spanish translation a type error, so `pnpm typecheck` catches it.
 */
export const en = {
  // Header / navigation
  'nav.home': 'Home',
  'nav.services': 'Services',
  'nav.bookOnline': 'Book Online',
  'nav.contact': 'Contact',
  'language.switchTo': 'Switch to',
  'social.facebookAriaLabel': 'Facebook',
  'social.instagramAriaLabel': 'Instagram',

  // Hero (line breaks are rendered as <br />)
  'hero.title': 'FEEL THE LARIOS\nINCOME TAX AND\nIMMIGRATION\nDIFFERENCE',
  'hero.learnMore': 'Learn More',

  // Home: services overview
  'servicesOverview.heading': 'Our Services',
  'servicesOverview.description':
    'We want you to succeed. Contact us today to see how you can benefit from our variety of services.',
  'servicesOverview.moreServices': 'More Services',

  // Home: contact section
  'contactSection.heading': 'GET IN TOUCH',
  'contactSection.intro1':
    "We're here to help you navigate your tax needs with confidence and ease. Whether you have questions about our services, need assistance with tax preparation, or want to schedule a consultation, our experienced team is ready to assist you. With offices conveniently located in San Diego and Tijuana, we serve clients on both sides of the border.",
  'contactSection.intro2':
    'Reach out to us today to find out how we can help you claim the deductions and credits you qualify for and meet your tax filing obligations. Your financial peace of mind is our priority.',
  'contactSection.contactUs': 'Contact Us',
  'contactSection.socialHeading': 'Stay Connected',
  'contactSection.socialText':
    'Follow us on social media for the latest tax tips, deadline reminders, and updates on tax law changes that may affect you. Join our community to stay informed year-round.',
  'contactSection.facebookName': 'Facebook',
  'contactSection.facebookDescription': 'Get tax tips and updates on our Facebook page',
  'contactSection.instagramName': 'Instagram',
  'contactSection.instagramDescription': 'Follow us for tax season reminders and insights',

  // Services page
  'servicesPage.heading': 'Our Services',

  // Service detail page
  'serviceDetail.aboutHeading': 'About This Service',
  'serviceDetail.callButton': 'Call Us For an Appointment',
  'serviceDetail.bookButton': 'Book Online',
  'serviceDetail.notFound': 'Service not found',

  // Book online page (the English page shows the San Diego office's Microsoft Bookings calendar)
  'bookOnline.heading': 'Book Online',
  'bookOnline.intro':
    'Pick a service, a date and a time that work for you. Appointments are held at our San Diego office.',
  'bookOnline.calendarNotice':
    'The booking calendar is provided by Microsoft Bookings. If you show it, Microsoft receives your IP address and may use cookies.',
  'bookOnline.showCalendar': 'Show booking calendar',
  'bookOnline.frameTitle': 'Online booking calendar for our San Diego office',
  'bookOnline.fallback': 'Having trouble with the calendar?',
  'bookOnline.scheduleLink': 'Schedule online',
  'bookOnline.scheduleLinkAriaLabel': 'Schedule online (opens in a new tab)',

  // Contact page
  'contactPage.imageAlt': 'Professionals',
  'contactPage.heading': 'CONTACT US',
  'contactPage.subheading':
    'Contact us to see how our expertise and personalized services can save you time, money, and frustration.',
  'contactPage.callButton': 'Call Us for an Appointment',

  'contactPage.privacyNotice':
    'Larios Income Tax and Immigration uses the contact details and information you send us to answer you and to provide the services you ask for. You can ask us at any time to limit how we use them. Please do not send Social Security numbers, passport numbers or copies of identity documents by email or WhatsApp.',
  'contactPage.privacyLink': 'Read our Privacy Policy',
  'contactPage.mapNotice':
    'The map is provided by Google. If you show it, Google receives your IP address and may use cookies.',
  'contactPage.showMap': 'Show map',
  'contactPage.openMap': 'Open in Google Maps',
  'contactPage.newTab': '(opens in a new tab)',

  // Privacy policy (the policy text is in features/privacy/privacy-policy.content.ts)
  'privacy.title': 'Privacy Policy',
  'privacy.contactHeading': 'Contact us about privacy',

  // Terms and conditions (the text is in features/terms/terms.content.ts)
  'terms.title': 'Terms and Conditions',
  'terms.contactHeading': 'Contact us about these terms',

  // Legal pages and disclosures
  'legal.effectiveDate': 'Effective date:',
  'legal.immigrationDisclosure':
    'We are not attorneys. We offer non-legal help with immigration matters, such as completing forms with the answers you give us, translating, and gathering documents. We do not give legal advice. We are a private business and are not affiliated with USCIS or any other government agency.',

  // Not found page
  'notFound.message': 'Page not found',
  'notFound.backHome': 'Back to the home page',

  // Footer
  'footer.companyName': 'Larios Income Tax & Immigration',
  'footer.usHeading': 'United States',
  'footer.mexicoHeading': 'Mexico',
  'footer.whatsapp': 'WhatsApp:',
  'footer.legalLabel': 'Legal',

  // Services catalog (see shared/constants/services.constants.ts)
  'services.freeConsultation': 'Free Consultation',
  'services.duration.30min': '30 min',
  'services.duration.40min': '40 min',
  'services.duration.45min': '45 min',
  'services.duration.50min': '50 min',
  'services.duration.1hr': '1 hr',
  'services.duration.1hr50min': '1 hr 50 min',

  'services.tax-preparation.title': 'Tax Preparation',
  'services.tax-preparation.imageAlt': 'A tax preparer reviews a return with a client.',
  'services.tax-preparation.brief':
    'Expert tax preparation for individuals and businesses, including the deductions and credits you qualify for.',
  'services.tax-preparation.description':
    'We prepare tax returns for individuals and businesses, and we look for the deductions and credits you qualify for. We handle all tax forms including 1040, Schedule C, and corporate returns. Our experienced team stays current with the latest tax laws and deductions. Whether you have simple W-2 income or complex business transactions, we provide personalized service to meet your unique tax situation. We also offer year-round tax planning advice to help you make informed financial decisions.',

  'services.immigration-services.title': 'Immigration Services',
  'services.immigration-services.imageAlt':
    'A staff member hands a couple a folder of immigration documents.',
  'services.immigration-services.brief':
    'Help with immigration forms, including visa applications, green cards, and family petitions.',
  'services.immigration-services.description':
    'We help you complete the paperwork for your immigration process. We assist with forms for family-based petitions, employment visas, green card applications, naturalization, DACA renewals, and adjustment of status. Our bilingual team fills out the forms with the answers you give us, translates your answers and documents, helps you gather supporting documents, and submits the completed forms to USCIS at your request. For legal advice about your options or your case, please consult an attorney or an accredited representative.',

  'services.translations.title': 'Translations',
  'services.translations.imageAlt':
    'A translator compares a Spanish birth certificate with its English translation.',
  'services.translations.brief':
    'Certified translation services for legal, immigration, and official documents.',
  'services.translations.description':
    'Professional translation services for all your legal, immigration, and official document needs. We provide certified translations for use with USCIS, courts, universities, and government agencies. Requirements vary, so please check with the agency that will receive your documents. Our experienced translators handle birth certificates, marriage certificates, divorce decrees, academic transcripts, financial documents, contracts, and more. Each translation is carefully reviewed for accuracy and includes a certificate of translation authenticity. We maintain strict confidentiality and work to deliver quickly without compromising quality. Trust us to bridge language barriers for your important documentation.',

  'services.e-file-rapid-refund.title': 'E-File & Refund Advance Loans',
  'services.e-file-rapid-refund.imageAlt':
    'A phone displays a confirmation checkmark beside a laptop and tax forms.',
  'services.e-file-rapid-refund.brief':
    'Electronic filing with Direct Deposit, and refund advance loans for taxpayers who qualify.',
  'services.e-file-rapid-refund.description':
    'File your tax return electronically and choose Direct Deposit for your refund. The IRS issues most refunds in less than 21 days, but some returns need more review and take longer, and no preparer can guarantee a refund date. If you need money sooner, taxpayers who qualify can apply for a refund advance. A refund advance is a loan from a financial institution: you borrow against your expected refund. It is not your tax refund, and the lender decides whether to approve it. We share your tax information with the lender only with your written consent. You can check the status of your refund at any time on IRS.gov.',

  'services.dual-citizenship.title': 'Dual Citizenship',
  'services.dual-citizenship.imageAlt': 'U.S. and Mexican flags stand side by side on a desk.',
  'services.dual-citizenship.brief':
    'Help with the forms and documents for dual citizenship.',
  'services.dual-citizenship.description':
    'We help you with the paperwork for dual citizenship. We share the published requirements, help you gather the necessary documents, and complete the application forms with the information you give us. Whether you are seeking to reclaim citizenship by descent, establish dual status through marriage, or maintain citizenship ties to your country of origin, we can help you prepare your application. For legal advice about how dual citizenship affects you, please consult an attorney.',

  'services.us-citizenship.title': 'U.S. Citizenship',
  'services.us-citizenship.imageAlt': 'A smiling woman holds a small U.S. flag and a folder.',
  'services.us-citizenship.brief':
    'Help with naturalization and U.S. citizenship application forms.',
  'services.us-citizenship.description':
    'Take the next step toward becoming a U.S. citizen with help from our bilingual team. We complete Form N-400 with the answers you give us, help you gather your documents, and help you study for the civics test with practice questions. We review the completed form with you before it is submitted. USCIS decides every application, and we cannot promise a result. If you have questions about whether you qualify, please consult an attorney.',

  'services.global-entry-sentri.title': 'Global Entry/Sentri',
  'services.global-entry-sentri.imageAlt': 'Cars approach a border crossing lane marked SENTRI.',
  'services.global-entry-sentri.brief':
    'Application assistance for trusted traveler programs to expedite border crossings.',
  'services.global-entry-sentri.description':
    'Streamline your travel experience with Global Entry and SENTRI trusted traveler programs. We assist with the complete application process for these U.S. Customs and Border Protection programs that expedite clearance for pre-approved, low-risk travelers. Global Entry provides expedited processing through U.S. customs, while SENTRI offers dedicated lanes at the U.S.-Mexico border. Our service includes application completion, document preparation, background check support, and interview scheduling assistance. We help you understand program benefits, eligibility requirements, and the renewal process. Save hours at the border and airport with these valuable programs.',

  'services.itins.title': 'ITINs',
  'services.itins.imageAlt':
    'A pen points to Form W-7 for an individual taxpayer identification number.',
  'services.itins.brief':
    'Individual Taxpayer Identification Number applications and renewals for tax filing.',
  'services.itins.description':
    'Obtain or renew your Individual Taxpayer Identification Number (ITIN) for federal tax reporting purposes. ITINs are essential for individuals who have tax filing or reporting requirements but do not qualify for a Social Security Number. We assist with new ITIN applications, renewals for expired numbers, and dependent ITINs for family members. As IRS-authorized Certifying Acceptance Agents, we can authenticate most original documents, so in most cases you do not have to mail them to the IRS. For dependents, we can authenticate only passports and birth certificates. Our service includes Form W-7 preparation, document certification, and application submission. We review your application with you before it is submitted.',

  'services.tourist-visas.title': 'Tourist Visas',
  'services.tourist-visas.imageAlt':
    'A couple waits at an airport gate with a passport and boarding pass.',
  'services.tourist-visas.brief':
    'Tourist visa application support for visitors to the United States.',
  'services.tourist-visas.description':
    'Plan your visit to the United States with our tourist visa application support services. We help with B-1/B-2 visitor visa applications for tourism, family visits, medical treatment, or business activities. Our services include DS-160 form completion, general information about the visa interview, help gathering supporting documents, and consular appointment scheduling. We complete the forms with the answers you give us and review them with you before they are submitted. A U.S. consular officer decides every visa application, and we cannot promise a result.',
} as const;

export type MessageKey = keyof typeof en;
