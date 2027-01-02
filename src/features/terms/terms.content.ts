import type { Locale } from '../../i18n/locales';
import type { LegalContent } from '../../shared/models/legal-document.model';

/**
 * The website's terms and conditions in each language. Keep both languages in step.
 *
 * They cover the use of the website. The work done for a client is covered by the written
 * agreement for that service. Follow docs/guides/compliance.md when you change the text, and
 * update `TERMS_EFFECTIVE_DATE` in the same change.
 */

/** ISO date the current terms took effect. */
export const TERMS_EFFECTIVE_DATE = '2027-01-02';

export const TERMS: Record<Locale, LegalContent> = {
  'en-US': {
    intro: [
      'These terms apply when you use the website of Larios Income Tax and Immigration (“we”), including its online booking page. By using this website, you accept them. If you do not agree with them, please do not use this website. You can still call us or visit an office.',
      'If you become a client, the written agreement for your service also applies. If that agreement and these terms say different things, the agreement applies.',
    ],
    sections: [
      {
        id: 'information',
        heading: 'Information on this website',
        paragraphs: [
          'This website describes our services in general terms. It is not tax, legal or immigration advice about your situation. Laws, government forms, fees and deadlines change, and some information here may be out of date. Talk to us, or to another qualified professional, before you make a decision based on it.',
          'Reading this website, contacting us or booking an appointment does not make you a client. You become a client when you and we agree on a service.',
        ],
      },
      {
        id: 'tax',
        heading: 'Tax services',
        paragraphs: [
          'We are a private business. We are not part of the IRS or any other tax agency, and none of them endorses us.',
        ],
        items: [
          'We prepare tax returns with the information and documents you give us. You are responsible for giving us complete and correct information, and for reviewing your return before you sign it.',
          'We cannot promise the amount or the date of a refund. The tax agency decides both.',
          'A refund advance is a loan from a financial institution. It is not your tax refund. The lender decides whether to approve it, and the lender’s own terms and costs apply.',
        ],
      },
      {
        id: 'immigration',
        heading: 'Immigration services',
        paragraphs: [
          'We are not attorneys and we do not give legal advice. We are not affiliated with USCIS or any other government agency.',
        ],
        items: [
          'We offer non-legal help, such as completing forms with the answers you give us, translating, and gathering documents.',
          'You are responsible for giving us true and complete answers, and for reviewing each form before you sign it.',
          'The government decides every application. We cannot promise a result or a processing time.',
        ],
        closing: [
          'For legal advice about your options or your case, please consult an attorney or an accredited representative.',
        ],
      },
      {
        id: 'appointments',
        heading: 'Appointments and deadlines',
        paragraphs: [
          'You can book an appointment online, through Microsoft Bookings, at our San Diego office (page in English) or our Tijuana office (page in Spanish). Microsoft’s own terms apply to that calendar. Please give correct contact details, and tell us as soon as you can if you need to change or cancel your appointment.',
          'Sending us a message or booking an appointment does not file anything for you and does not extend a tax or immigration deadline. If your deadline is close, call us.',
        ],
      },
      {
        id: 'fees',
        heading: 'Fees',
        paragraphs: [
          'This website does not list our fees or take payments. Ask us what a service costs and what it includes before you agree to it. Government agencies may charge their own fees.',
        ],
      },
      {
        id: 'use',
        heading: 'Using this website',
        paragraphs: ['This website is for adults. When you use it, do not:'],
        items: [
          'Break the law, or pretend to be another person or business.',
          'Book appointments that you do not plan to keep.',
          'Try to get into, damage or overload this website or the systems behind it.',
          'Send us harmful software or unwanted advertising.',
        ],
        closing: [
          'Please do not send Social Security numbers, passport numbers or copies of identity documents by email or WhatsApp. Call us or visit an office instead.',
        ],
      },
      {
        id: 'content',
        heading: 'Our content',
        paragraphs: [
          'The text, images, logo and design of this website belong to us or to the people who let us use them. You can view, share links to, and print pages for your own personal use. Ask us for permission before you copy or use them for any other purpose.',
          'The images of our services were created with artificial intelligence. They illustrate the services. They do not show real people, our staff, our clients or official documents.',
        ],
      },
      {
        id: 'third-parties',
        heading: 'Other websites',
        paragraphs: [
          'This website links to or shows services from other companies, such as Google Maps, Microsoft Bookings, Facebook and Instagram. We do not control them, and their own terms and privacy policies apply when you use them.',
        ],
      },
      {
        id: 'privacy',
        heading: 'Privacy',
        paragraphs: [
          'Our Privacy Policy explains how we handle your personal information. You can find the link at the bottom of every page.',
        ],
      },
      {
        id: 'liability',
        heading: 'Our responsibility',
        paragraphs: [
          'We try to keep this website correct and available, but we provide it as it is. We cannot promise that it will always work or be free of errors.',
          'To the extent the law allows, we are not responsible for losses that result from relying only on the general information on this website, from this website not being available, or from the websites of other companies.',
          'These terms do not limit our responsibility for the services we provide to our clients, or any right or responsibility that the law does not allow us to limit.',
        ],
      },
      {
        id: 'law',
        heading: 'Governing law',
        paragraphs: [
          'The laws of the State of California, United States, apply to these terms. If you live in Mexico, you also keep the rights that Mexican consumer protection law gives you, and you can contact the Procuraduría Federal del Consumidor (Profeco).',
          'If you have a problem with this website, please contact us first so that we can try to solve it.',
          'If a court decides that part of these terms is not valid, the rest still applies.',
        ],
      },
      {
        id: 'changes',
        heading: 'Changes to these terms',
        paragraphs: [
          'If we change these terms, we post the new version on this page with a new effective date. The new version applies from that date. We publish these terms in English and in Spanish, and both versions are meant to say the same thing.',
        ],
      },
    ],
  },
  'es-MX': {
    intro: [
      'Estos términos se aplican cuando usted usa el sitio web de Larios Income Tax and Immigration (“nosotros”), incluida su página de citas en línea. Al usar este sitio web, usted los acepta. Si no está de acuerdo con ellos, no use este sitio web. Puede llamarnos o visitar una oficina.',
      'Si se convierte en cliente, también se aplica el contrato por escrito de su servicio. Si ese contrato y estos términos dicen cosas distintas, se aplica el contrato.',
    ],
    sections: [
      {
        id: 'information',
        heading: 'Información de este sitio web',
        paragraphs: [
          'Este sitio web describe nuestros servicios de manera general. No es asesoría fiscal, legal ni migratoria sobre su situación. Las leyes, los formularios, las tarifas y los plazos del gobierno cambian, y es posible que parte de esta información no esté actualizada. Hable con nosotros, o con otro profesional calificado, antes de tomar una decisión basada en ella.',
          'Leer este sitio web, contactarnos o agendar una cita no le convierte en cliente. Usted se convierte en cliente cuando acordamos un servicio.',
        ],
      },
      {
        id: 'tax',
        heading: 'Servicios de impuestos',
        paragraphs: [
          'Somos una empresa privada. No formamos parte del IRS ni de ninguna otra autoridad fiscal, y ninguna de ellas nos respalda.',
        ],
        items: [
          'Preparamos las declaraciones de impuestos con la información y los documentos que usted nos da. Usted es responsable de darnos información completa y correcta, y de revisar su declaración antes de firmarla.',
          'No podemos prometer el monto ni la fecha de un reembolso. La autoridad fiscal decide ambos.',
          'El anticipo de reembolso es un préstamo de una institución financiera. No es su reembolso de impuestos. La institución financiera decide si lo aprueba, y se aplican sus propios términos y costos.',
        ],
      },
      {
        id: 'immigration',
        heading: 'Servicios de inmigración',
        paragraphs: [
          'No somos abogados y no damos asesoría legal. No estamos afiliados a USCIS ni a ninguna otra dependencia gubernamental.',
        ],
        items: [
          'Ofrecemos ayuda no legal, como completar formularios con las respuestas que usted nos da, traducir y reunir documentos.',
          'Usted es responsable de darnos respuestas verdaderas y completas, y de revisar cada formulario antes de firmarlo.',
          'El gobierno decide cada solicitud. No podemos prometer un resultado ni un tiempo de trámite.',
        ],
        closing: [
          'Para recibir asesoría legal sobre sus opciones o su caso, consulte a un abogado o a un representante acreditado.',
        ],
      },
      {
        id: 'appointments',
        heading: 'Citas y plazos',
        paragraphs: [
          'Puede agendar una cita en línea, a través de Microsoft Bookings, en nuestra oficina de Tijuana (página en español) o de San Diego (página en inglés). A ese calendario se aplican los términos de Microsoft. Dé datos de contacto correctos y avísenos lo antes posible si necesita cambiar o cancelar su cita.',
          'Enviarnos un mensaje o agendar una cita no presenta ningún trámite en su nombre ni extiende un plazo fiscal o migratorio. Si su fecha límite está cerca, llámenos.',
        ],
      },
      {
        id: 'fees',
        heading: 'Honorarios',
        paragraphs: [
          'Este sitio web no muestra nuestros honorarios ni recibe pagos. Pregúntenos cuánto cuesta un servicio y qué incluye antes de aceptarlo. Las dependencias gubernamentales pueden cobrar sus propias tarifas.',
        ],
      },
      {
        id: 'use',
        heading: 'Uso de este sitio web',
        paragraphs: ['Este sitio web es para personas adultas. Al usarlo, no debe:'],
        items: [
          'Infringir la ley ni hacerse pasar por otra persona o empresa.',
          'Agendar citas a las que no piensa asistir.',
          'Intentar entrar sin autorización, dañar o sobrecargar este sitio web o los sistemas que lo hacen funcionar.',
          'Enviarnos programas dañinos o publicidad no deseada.',
        ],
        closing: [
          'No envíe números de Seguro Social, números de pasaporte ni copias de documentos de identidad por correo electrónico o WhatsApp. Llámenos o visite una oficina.',
        ],
      },
      {
        id: 'content',
        heading: 'Nuestro contenido',
        paragraphs: [
          'Los textos, las imágenes, el logotipo y el diseño de este sitio web nos pertenecen a nosotros o a quienes nos permiten usarlos. Puede ver las páginas, compartir sus enlaces e imprimirlas para su uso personal. Pídanos permiso antes de copiarlos o usarlos para cualquier otro fin.',
          'Las imágenes de nuestros servicios se crearon con inteligencia artificial. Ilustran los servicios. No muestran a personas reales, a nuestro personal, a nuestros clientes ni documentos oficiales.',
        ],
      },
      {
        id: 'third-parties',
        heading: 'Otros sitios web',
        paragraphs: [
          'Este sitio web tiene enlaces a servicios de otras empresas o los muestra, como Google Maps, Microsoft Bookings, Facebook e Instagram. No los controlamos, y cuando usted los usa se aplican sus propios términos y políticas de privacidad.',
        ],
      },
      {
        id: 'privacy',
        heading: 'Privacidad',
        paragraphs: [
          'Nuestro Aviso de Privacidad explica cómo tratamos sus datos personales. El enlace está al final de cada página.',
        ],
      },
      {
        id: 'liability',
        heading: 'Nuestra responsabilidad',
        paragraphs: [
          'Procuramos que este sitio web sea correcto y esté disponible, pero lo ofrecemos tal como está. No podemos prometer que siempre funcione o que no tenga errores.',
          'En la medida en que la ley lo permite, no somos responsables de las pérdidas que resulten de confiar solo en la información general de este sitio web, de que el sitio no esté disponible o de los sitios web de otras empresas.',
          'Estos términos no limitan nuestra responsabilidad por los servicios que prestamos a nuestros clientes, ni ningún derecho o responsabilidad que la ley no nos permita limitar.',
        ],
      },
      {
        id: 'law',
        heading: 'Ley aplicable',
        paragraphs: [
          'A estos términos se aplican las leyes del estado de California, Estados Unidos. Si usted vive en México, también conserva los derechos que le da la ley mexicana de protección al consumidor y puede acudir a la Procuraduría Federal del Consumidor (Profeco).',
          'Si tiene un problema con este sitio web, contáctenos primero para que podamos intentar resolverlo.',
          'Si un tribunal decide que una parte de estos términos no es válida, el resto se sigue aplicando.',
        ],
      },
      {
        id: 'changes',
        heading: 'Cambios a estos términos',
        paragraphs: [
          'Si cambiamos estos términos, publicamos la nueva versión en esta página con una nueva fecha de vigencia. La nueva versión se aplica a partir de esa fecha. Publicamos estos términos en inglés y en español, y ambas versiones tienen el propósito de decir lo mismo.',
        ],
      },
    ],
  },
};
