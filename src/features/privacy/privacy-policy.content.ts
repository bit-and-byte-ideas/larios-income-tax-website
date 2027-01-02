import type { Locale } from '../../i18n/locales';
import type { LegalContent } from '../../shared/models/legal-document.model';

/**
 * The privacy policy text in each language.
 *
 * The English text covers the California Online Privacy Protection Act (Bus. & Prof. Code
 * sections 22575-22579). The Spanish text is also the "aviso de privacidad" of Mexico's Ley
 * Federal de Protección de Datos Personales en Posesión de los Particulares (articles 15, 16,
 * 28, 31 and 35). Keep both languages in step.
 *
 * The business is assumed to be below the thresholds of the California Consumer Privacy Act, so
 * the policy has no CCPA notices. See "California laws reviewed" in docs/guides/compliance.md
 * before the business grows or starts to sell or share personal information.
 *
 * The policy describes what the site really does. Update it, and `PRIVACY_EFFECTIVE_DATE`, in
 * the same change that adds a cookie, a form, analytics, an embed or another third party.
 */

/** ISO date the current policy text took effect. */
export const PRIVACY_EFFECTIVE_DATE = '2027-01-02';

export const PRIVACY_POLICY: Record<Locale, LegalContent> = {
  'en-US': {
    intro: [
      'This policy explains what personal information Larios Income Tax and Immigration (“we”) handles through this website and when you contact us by phone, email, WhatsApp or social media, and the choices you have.',
      'If you become a client, we may give you other notices and consent forms for your tax or immigration matter. They apply together with this policy.',
    ],
    sections: [
      {
        id: 'information',
        heading: 'Information we collect',
        paragraphs: [
          'This website has no forms, accounts or payments of its own. Only the online booking calendar, described below, asks you for personal information. We handle:',
        ],
        items: [
          'Technical data: the company that hosts this website, Microsoft Azure, processes standard request data, such as your IP address, browser type and the pages you request, to deliver and protect the site.',
          'Usage statistics: Cloudflare Web Analytics measures visits to this website, as described below.',
          'Contact data: your name, phone number, email address and what you tell us when you call, write or message us, or book an appointment online.',
          'Service data: if you ask us for a service, the information that service needs. This can include identification documents, tax and financial information, family information and immigration information. We ask you for it directly, not through this website.',
        ],
        closing: [
          'Some service data is financial or sensitive. For example, immigration documents can reveal your national or ethnic origin. We ask for your express consent to use it when the law requires it.',
        ],
      },
      {
        id: 'cookies',
        heading: 'Cookies, tracking and other websites',
        paragraphs: [
          'This website does not set cookies, does not store information in your browser, and does not use advertising trackers. That is why you do not see a cookie banner.',
          'We use Cloudflare Web Analytics to count visits and measure how fast our pages load. It runs on every page. Cloudflare receives your IP address, as any website you connect to does, and the page you visit, the page that sent you here, your country, your browser, operating system and type of device, and page loading times. We see this information only as statistics. Cloudflare states that this service does not use cookies or browser storage and does not identify individual visitors by their IP address or browser. Cloudflare’s privacy policy applies (cloudflare.com/privacypolicy). If you block it in your browser, this website works the same way.',
          'Because we do not track you over time or across other websites, this website works the same way whether or not your browser sends a “Do Not Track” or Global Privacy Control signal.',
          'The contact page can show a Google map. It loads only if you select “Show map”. Google then receives your IP address, may use cookies, and may collect information about your online activity over time and across websites, under Google’s own privacy policy (policies.google.com/privacy).',
          'The appointments page can show the Microsoft Bookings calendar of our San Diego office (/appointments, in English) or our Tijuana office (/es/appointments, in Spanish). It loads only if you select “Show booking calendar” or open the “Schedule online” link. Microsoft then receives your IP address and may use cookies, under Microsoft’s privacy statement (privacy.microsoft.com/privacystatement). If you book an appointment, the name, email address, phone number and notes you enter reach us through Microsoft Bookings.',
          'We link to Facebook, Instagram, WhatsApp and Google Maps. When you open those links, the privacy policies of those companies apply.',
        ],
      },
      {
        id: 'use',
        heading: 'How we use your information',
        paragraphs: ['We use your information to do what you ask us to do and to meet our obligations:'],
        items: [
          'Answer your questions and schedule appointments.',
          'Provide the services you request.',
          'Keep the records the law requires.',
          'Keep this website working and secure.',
          'Understand how this website is used, through visit statistics, and improve it.',
        ],
        closing: [
          'We need your consent for other purposes, such as sending you promotional messages or sharing your tax information with a lender for a refund advance loan. You can say no, and you can still use our other services.',
          'This website has no chatbot or other artificial intelligence tool that talks with you, and it makes no automated decisions about you. People answer your calls, messages and bookings.',
        ],
      },
      {
        id: 'sharing',
        heading: 'Who we share it with',
        paragraphs: [
          'We do not sell personal information, and we do not share it with other companies for their advertising. We share it only with:',
        ],
        items: [
          'Companies that provide our website and messages, such as Microsoft (hosting and online booking), Cloudflare (visit statistics), Google (email) and WhatsApp.',
          'Government agencies, when you ask us to file something for you. Examples are the IRS, the California Franchise Tax Board and USCIS.',
          'Financial institutions, for a refund-related loan or product you apply for, and only with your written consent.',
          'Authorities, when the law requires it.',
        ],
        closing: [
          'We have offices in the United States and Mexico, and the companies above may handle information in other countries. When the law requires your consent to send your information to someone else or to another country, we ask you first, and you can accept or refuse.',
        ],
      },
      {
        id: 'rights',
        heading: 'Your choices and rights',
        paragraphs: [
          'You can ask us to show you, correct or delete your personal information, to limit how we use or share it, or to stop using it. You can also withdraw a consent you gave us. Write to either email address below. We may need to keep some records when the law requires it.',
          'If Mexican law protects your information, you have the rights of access, rectification, cancellation and opposition (ARCO rights). Include in your request:',
        ],
        items: [
          'Your name, and an address or another way to send you our answer.',
          'A copy of a document that proves your identity or, if someone represents you, that person’s identity and authority.',
          'The right you want to use, and a clear description of the information it is about.',
          'For a correction, the change you want and a document that supports it.',
        ],
        closing: [
          'We answer ARCO requests within 20 business days. If your request is approved, we carry it out within 15 business days after our answer. Each period can be extended once, for the same length of time, when the circumstances justify it. Requests are free, except for the cost of copies or shipping. The authority for data protection in Mexico is the Secretaría Anticorrupción y Buen Gobierno.',
        ],
      },
      {
        id: 'security',
        heading: 'Security and how long we keep information',
        paragraphs: [
          'This website uses an encrypted connection (HTTPS). Email and messaging apps are less suitable for sensitive information, so please do not send Social Security numbers, passport numbers or copies of identity documents that way. Call us or visit an office instead.',
          'We keep your information for as long as we need it for the purposes above and for as long as tax, immigration and other laws require.',
        ],
      },
      {
        id: 'children',
        heading: 'Children',
        paragraphs: [
          'This website is for adults. We do not knowingly collect information from children through it. A parent or guardian gives us the information about a child that a service needs.',
        ],
      },
      {
        id: 'changes',
        heading: 'Changes to this policy',
        paragraphs: [
          'If we change this policy, we post the new version on this page with a new effective date. We announce important changes at the top of this page.',
        ],
      },
    ],
  },
  'es-MX': {
    intro: [
      'Este aviso explica qué datos personales trata Larios Income Tax and Immigration (“nosotros”) a través de este sitio web y cuando usted nos contacta por teléfono, correo electrónico, WhatsApp o redes sociales, y las opciones que usted tiene. Larios Income Tax and Immigration, con los domicilios que aparecen al final de este aviso, es responsable de sus datos personales.',
      'Si se convierte en cliente, es posible que le entreguemos otros avisos y formularios de consentimiento para su asunto fiscal o migratorio. Esos documentos se aplican junto con este aviso.',
    ],
    sections: [
      {
        id: 'information',
        heading: 'Datos personales que tratamos',
        paragraphs: [
          'Este sitio web no tiene formularios, cuentas ni pagos propios. Solo el calendario de citas en línea, descrito más abajo, le pide datos personales. Tratamos:',
        ],
        items: [
          'Datos técnicos: la empresa que aloja este sitio web, Microsoft Azure, procesa datos estándar de cada solicitud, como su dirección IP, el tipo de navegador y las páginas que solicita, para mostrar y proteger el sitio.',
          'Estadísticas de uso: Cloudflare Web Analytics mide las visitas a este sitio web, como se describe más abajo.',
          'Datos de contacto: su nombre, teléfono, correo electrónico y lo que usted nos dice cuando nos llama, nos escribe, nos envía un mensaje o agenda una cita en línea.',
          'Datos para el servicio: si nos solicita un servicio, la información que ese servicio necesita. Puede incluir documentos de identificación, información fiscal y financiera, información familiar e información migratoria. Se la pedimos directamente a usted, no a través de este sitio web.',
        ],
        closing: [
          'Algunos datos para el servicio son financieros o sensibles. Por ejemplo, los documentos migratorios pueden revelar su origen nacional o étnico. Le pedimos su consentimiento expreso para usarlos cuando la ley lo exige.',
        ],
      },
      {
        id: 'cookies',
        heading: 'Cookies, rastreo y otros sitios web',
        paragraphs: [
          'Este sitio web no instala cookies, no guarda información en su navegador y no usa rastreadores publicitarios. Por eso no ve un aviso de cookies.',
          'Usamos Cloudflare Web Analytics para contar las visitas y medir la rapidez con que cargan nuestras páginas. Funciona en todas las páginas. Cloudflare recibe su dirección IP, como cualquier sitio web al que usted se conecta, y la página que visita, la página desde la que llegó, su país, su navegador, sistema operativo y tipo de dispositivo, y los tiempos de carga. Nosotros vemos esta información solo como estadísticas. Cloudflare declara que este servicio no usa cookies ni almacenamiento del navegador y que no identifica a cada visitante por su dirección IP o su navegador. Se aplica la política de privacidad de Cloudflare (cloudflare.com/privacypolicy). Si lo bloquea en su navegador, este sitio web funciona igual.',
          'Como no le rastreamos a lo largo del tiempo ni en otros sitios web, este sitio funciona igual si su navegador envía o no una señal de “No rastrear” (Do Not Track) o de Control Global de Privacidad.',
          'La página de contacto puede mostrar un mapa de Google. Se carga solo si usted selecciona “Mostrar mapa”. En ese caso, Google recibe su dirección IP, puede usar cookies y puede recopilar información sobre su actividad en línea a lo largo del tiempo y en distintos sitios web, conforme a la política de privacidad de Google (policies.google.com/privacy).',
          'La página de citas puede mostrar el calendario de Microsoft Bookings de nuestra oficina de Tijuana (/es/appointments, en español) o de San Diego (/appointments, en inglés). Se carga solo si usted selecciona “Mostrar calendario de citas” o abre el enlace “Agendar en línea”. En ese caso, Microsoft recibe su dirección IP y puede usar cookies, conforme a la declaración de privacidad de Microsoft (privacy.microsoft.com/privacystatement). Si agenda una cita, el nombre, el correo electrónico, el teléfono y las notas que escriba nos llegan a través de Microsoft Bookings.',
          'Tenemos enlaces a Facebook, Instagram, WhatsApp y Google Maps. Cuando abre esos enlaces, se aplican las políticas de privacidad de esas empresas.',
        ],
      },
      {
        id: 'use',
        heading: 'Para qué usamos sus datos',
        paragraphs: [
          'Usamos sus datos para hacer lo que usted nos solicita y cumplir con nuestras obligaciones:',
        ],
        items: [
          'Responder sus preguntas y programar citas.',
          'Prestarle los servicios que solicita.',
          'Conservar los registros que exige la ley.',
          'Mantener este sitio web en funcionamiento y seguro.',
          'Entender cómo se usa este sitio web, mediante estadísticas de visitas, y mejorarlo.',
        ],
        closing: [
          'Necesitamos su consentimiento para otras finalidades, como enviarle mensajes promocionales o compartir su información fiscal con una institución financiera para un préstamo de anticipo de reembolso. Usted puede negarse y seguir usando nuestros otros servicios.',
          'Este sitio web no tiene un chatbot ni otra herramienta de inteligencia artificial que converse con usted, y no toma decisiones automatizadas sobre usted. Personas atienden sus llamadas, mensajes y citas.',
        ],
      },
      {
        id: 'sharing',
        heading: 'Con quién los compartimos',
        paragraphs: ['No vendemos datos personales ni los compartimos con otras empresas para su publicidad. Los compartimos solo con:'],
        items: [
          'Empresas que nos proporcionan el sitio web y los mensajes, como Microsoft (alojamiento y citas en línea), Cloudflare (estadísticas de visitas), Google (correo electrónico) y WhatsApp.',
          'Dependencias gubernamentales, cuando usted nos pide presentar un trámite. Por ejemplo, el IRS, el Franchise Tax Board de California y USCIS.',
          'Instituciones financieras, para un préstamo o producto relacionado con su reembolso que usted solicite, y solo con su consentimiento por escrito.',
          'Autoridades, cuando la ley lo exige.',
        ],
        closing: [
          'Tenemos oficinas en Estados Unidos y en México, y las empresas mencionadas pueden tratar datos en otros países. Cuando la ley exige su consentimiento para transferir sus datos a otra persona o a otro país, se lo pedimos antes, y usted puede aceptar o no la transferencia.',
        ],
      },
      {
        id: 'rights',
        heading: 'Sus opciones y derechos',
        paragraphs: [
          'Puede pedirnos que le mostremos, corrijamos o eliminemos sus datos personales, que limitemos su uso o divulgación, o que dejemos de usarlos. También puede revocar un consentimiento que nos haya dado. Escriba a cualquiera de los correos electrónicos que aparecen abajo. Es posible que debamos conservar algunos registros cuando la ley lo exige.',
          'Si la ley mexicana protege sus datos, usted tiene los derechos de acceso, rectificación, cancelación y oposición (derechos ARCO). Incluya en su solicitud:',
        ],
        items: [
          'Su nombre y su domicilio u otro medio para recibir nuestra respuesta.',
          'Una copia de un documento que acredite su identidad o, si alguien le representa, la identidad y la personalidad de su representante.',
          'El derecho que desea ejercer y una descripción clara de los datos personales correspondientes.',
          'Para una rectificación, el cambio que solicita y un documento que lo sustente.',
        ],
        closing: [
          'Respondemos las solicitudes ARCO en un plazo máximo de 20 días hábiles. Si su solicitud procede, la hacemos efectiva dentro de los 15 días hábiles siguientes a nuestra respuesta. Cada plazo puede ampliarse una sola vez por un periodo igual, cuando las circunstancias lo justifiquen. Las solicitudes son gratuitas, salvo los costos de copias o envío. La autoridad de protección de datos personales en México es la Secretaría Anticorrupción y Buen Gobierno.',
        ],
      },
      {
        id: 'security',
        heading: 'Seguridad y conservación de los datos',
        paragraphs: [
          'Este sitio web usa una conexión cifrada (HTTPS). El correo electrónico y las aplicaciones de mensajería son menos adecuados para la información sensible, así que no envíe por esos medios números de Seguro Social, números de pasaporte ni copias de documentos de identidad. Llámenos o visite una oficina.',
          'Conservamos sus datos mientras los necesitamos para las finalidades anteriores y durante el tiempo que exigen las leyes fiscales, migratorias y otras leyes aplicables.',
        ],
      },
      {
        id: 'children',
        heading: 'Menores de edad',
        paragraphs: [
          'Este sitio web es para personas adultas. No recopilamos a sabiendas datos de menores a través de él. El padre, la madre o el tutor nos da los datos del menor que un servicio necesita.',
        ],
      },
      {
        id: 'changes',
        heading: 'Cambios a este aviso',
        paragraphs: [
          'Si cambiamos este aviso, publicamos la nueva versión en esta página con una nueva fecha de vigencia. Anunciamos los cambios importantes al inicio de esta página.',
        ],
      },
    ],
  },
};
