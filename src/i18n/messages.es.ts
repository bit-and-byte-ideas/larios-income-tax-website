/**
 * Spanish (es-MX) UI strings.
 *
 * Typed against the English catalog: a key missing here is a type error.
 */
import type { MessageKey } from './messages.en';

export const es: Record<MessageKey, string> = {
  'nav.home': 'Inicio',
  'nav.services': 'Servicios',
  // Not shown today: online booking is on the English site only (see SINGLE_LOCALE_PAGES in
  // locales.ts). Kept so the page can open in Spanish by changing that entry alone.
  'nav.bookOnline': 'Reservar en Línea',
  'nav.contact': 'Contacto',
  'language.switchTo': 'Cambiar a',
  'social.facebookAriaLabel': 'Facebook',
  'social.instagramAriaLabel': 'Instagram',
  'hero.title': 'SIENTE LA DIFERENCIA DE\nLARIOS\nINCOME TAX E\nINMIGRACIÓN',
  'hero.learnMore': 'Más Información',
  'servicesOverview.heading': 'Nuestros Servicios',
  'servicesOverview.description':
    'Queremos que tengas éxito. Contáctanos hoy para ver cómo puedes beneficiarte de nuestra variedad de servicios.',
  'servicesOverview.moreServices': 'Más Servicios',
  'contactSection.heading': 'CONTÁCTENOS',
  'contactSection.intro1':
    'Estamos aquí para ayudarle a navegar sus necesidades fiscales con confianza y facilidad. Ya sea que tenga preguntas sobre nuestros servicios, necesite ayuda con la preparación de impuestos o desee programar una consulta, nuestro experimentado equipo está listo para asistirle. Con oficinas convenientemente ubicadas en San Diego y Tijuana, atendemos a clientes en ambos lados de la frontera.',
  'contactSection.intro2':
    'Contáctenos hoy para saber cómo podemos ayudarle a reclamar las deducciones y los créditos a los que tiene derecho y a cumplir con sus obligaciones fiscales. Su tranquilidad financiera es nuestra prioridad.',
  'contactSection.contactUs': 'Contáctenos',
  'contactSection.socialHeading': 'Manténgase Conectado',
  'contactSection.socialText':
    'Síganos en las redes sociales para obtener los últimos consejos fiscales, recordatorios de fechas límite y actualizaciones sobre cambios en las leyes fiscales que puedan afectarle. Únase a nuestra comunidad para mantenerse informado durante todo el año.',
  'contactSection.facebookName': 'Facebook',
  'contactSection.facebookDescription':
    'Obtenga consejos fiscales y actualizaciones en nuestra página de Facebook',
  'contactSection.instagramName': 'Instagram',
  'contactSection.instagramDescription':
    'Síguenos para recordatorios de temporada fiscal y consejos',
  'servicesPage.heading': 'Nuestros Servicios',
  'serviceDetail.aboutHeading': 'Acerca de Este Servicio',
  'serviceDetail.callButton': 'Llámenos Para una Cita',
  'serviceDetail.bookButton': 'Reservar en Línea',
  'serviceDetail.notFound': 'Servicio no encontrado',
  // Book online page: not shown today (English site only, see nav.bookOnline).
  'bookOnline.heading': 'Reservar en Línea',
  'bookOnline.intro':
    'Elija el servicio, la fecha y la hora que más le convengan. Las citas son en nuestra oficina de San Diego.',
  'bookOnline.calendarNotice':
    'El calendario de citas lo proporciona Microsoft Bookings. Si lo muestra, Microsoft recibe su dirección IP y puede usar cookies.',
  'bookOnline.showCalendar': 'Mostrar calendario de citas',
  'bookOnline.frameTitle': 'Calendario de citas en línea de nuestra oficina de San Diego',
  'bookOnline.fallback': '¿Tiene problemas con el calendario?',
  'bookOnline.scheduleLink': 'Agendar en línea',
  'bookOnline.scheduleLinkAriaLabel': 'Agendar en línea (se abre en una pestaña nueva)',
  'contactPage.imageAlt': 'Profesionales',
  'contactPage.heading': 'CONTÁCTENOS',
  'contactPage.subheading':
    'Contáctenos para ver cómo nuestra experiencia y servicios personalizados pueden ahorrarle tiempo, dinero y frustraciones.',
  'contactPage.callButton': 'Llámenos para una Cita',
  'contactPage.privacyNotice':
    'Larios Income Tax and Immigration usa los datos de contacto y la información que usted nos envía para responderle y prestarle los servicios que solicita. Puede pedirnos en cualquier momento que limitemos su uso. No envíe números de Seguro Social, números de pasaporte ni copias de documentos de identidad por correo electrónico o WhatsApp.',
  'contactPage.privacyLink': 'Lea nuestro Aviso de Privacidad',
  'contactPage.mapNotice':
    'El mapa lo proporciona Google. Si lo muestra, Google recibe su dirección IP y puede usar cookies.',
  'contactPage.showMap': 'Mostrar mapa',
  'contactPage.openMap': 'Abrir en Google Maps',
  'contactPage.newTab': '(se abre en una pestaña nueva)',
  'privacy.title': 'Aviso de Privacidad',
  'privacy.contactHeading': 'Contáctenos sobre su privacidad',
  'terms.title': 'Términos y Condiciones',
  'terms.contactHeading': 'Contáctenos sobre estos términos',
  'legal.effectiveDate': 'Fecha de vigencia:',
  'legal.immigrationDisclosure':
    'No somos abogados. Ofrecemos ayuda no legal en asuntos migratorios, como completar formularios con las respuestas que usted nos da, traducir y reunir documentos. No damos asesoría legal. Somos una empresa privada y no estamos afiliados a USCIS ni a ninguna otra dependencia gubernamental.',
  'notFound.message': 'Página no encontrada',
  'notFound.backHome': 'Volver a la página de inicio',
  'footer.companyName': 'Larios Income Tax & Inmigración',
  'footer.usHeading': 'Estados Unidos',
  'footer.mexicoHeading': 'México',
  'footer.whatsapp': 'WhatsApp:',
  'footer.legalLabel': 'Legal',
  'services.freeConsultation': 'Consulta Gratuita',
  'services.duration.30min': '30 min',
  'services.duration.40min': '40 min',
  'services.duration.45min': '45 min',
  'services.duration.50min': '50 min',
  'services.duration.1hr': '1 hr',
  'services.duration.1hr50min': '1 hr 50 min',
  'services.tax-preparation.title': 'Preparación de Impuestos',
  'services.tax-preparation.imageAlt':
    'Un preparador de impuestos revisa una declaración con una clienta.',
  'services.tax-preparation.brief':
    'Preparación experta de impuestos para individuos y empresas, con las deducciones y los créditos a los que tiene derecho.',
  'services.tax-preparation.description':
    'Preparamos declaraciones de impuestos para individuos y empresas, y buscamos las deducciones y los créditos a los que tiene derecho. Manejamos todos los formularios de impuestos incluyendo 1040, Schedule C y declaraciones corporativas. Nuestro experimentado equipo se mantiene actualizado con las últimas leyes fiscales y deducciones. Ya sea que tenga ingresos simples W-2 o transacciones comerciales complejas, brindamos servicio personalizado para satisfacer su situación fiscal única. También ofrecemos asesoramiento de planificación fiscal durante todo el año para ayudarle a tomar decisiones financieras informadas.',
  'services.immigration-services.title': 'Servicios de Inmigración',
  'services.immigration-services.imageAlt':
    'Una integrante del personal entrega a una pareja una carpeta con documentos de inmigración.',
  'services.immigration-services.brief':
    'Ayuda con formularios de inmigración, incluyendo solicitudes de visa, tarjetas verdes y peticiones familiares.',
  'services.immigration-services.description':
    'Le ayudamos a completar los documentos de su proceso migratorio. Asistimos con los formularios de peticiones familiares, visas de empleo, solicitudes de tarjeta verde, naturalización, renovaciones DACA y ajuste de estatus. Nuestro equipo bilingüe llena los formularios con las respuestas que usted nos da, traduce sus respuestas y documentos, le ayuda a reunir los documentos de apoyo y presenta los formularios completos ante USCIS cuando usted lo solicita. Para recibir asesoría legal sobre sus opciones o su caso, consulte a un abogado o a un representante acreditado.',
  'services.translations.title': 'Traducciones',
  'services.translations.imageAlt':
    'Un traductor compara un acta de nacimiento en español con su traducción al inglés.',
  'services.translations.brief':
    'Servicios de traducción certificada para documentos legales, de inmigración y oficiales.',
  'services.translations.description':
    'Servicios profesionales de traducción para todas sus necesidades de documentos legales, de inmigración y oficiales. Proporcionamos traducciones certificadas para presentarse ante USCIS, tribunales, universidades y agencias gubernamentales. Los requisitos varían, así que consulte con la institución que recibirá sus documentos. Nuestros traductores experimentados manejan certificados de nacimiento, certificados de matrimonio, decretos de divorcio, expedientes académicos, documentos financieros, contratos y más. Cada traducción se revisa cuidadosamente e incluye un certificado de autenticidad de traducción. Mantenemos estricta confidencialidad y trabajamos para entregar con rapidez sin comprometer la calidad. Confíe en nosotros para eliminar las barreras del idioma en su documentación importante.',
  'services.e-file-rapid-refund.title': 'Presentación Electrónica y Préstamos de Anticipo de Reembolso',
  'services.e-file-rapid-refund.imageAlt':
    'Un celular muestra una marca de confirmación junto a una computadora portátil y formularios de impuestos.',
  'services.e-file-rapid-refund.brief':
    'Presentación electrónica con Depósito Directo y préstamos de anticipo de reembolso para contribuyentes que califiquen.',
  'services.e-file-rapid-refund.description':
    'Presente su declaración de impuestos electrónicamente y elija el Depósito Directo para su reembolso. El IRS emite la mayoría de los reembolsos en menos de 21 días, pero algunas declaraciones requieren más revisión y tardan más, y ningún preparador puede garantizar una fecha de reembolso. Si necesita dinero antes, los contribuyentes que califiquen pueden solicitar un anticipo de reembolso. El anticipo de reembolso es un préstamo de una institución financiera: usted pide prestado contra el reembolso que espera recibir. No es su reembolso de impuestos, y la institución financiera decide si lo aprueba. Compartimos su información fiscal con la institución financiera solo con su consentimiento por escrito. Puede consultar el estado de su reembolso en cualquier momento en IRS.gov.',
  'services.dual-citizenship.title': 'Doble Ciudadanía',
  'services.dual-citizenship.imageAlt':
    'Las banderas de Estados Unidos y México están juntas sobre un escritorio.',
  'services.dual-citizenship.brief':
    'Ayuda con los formularios y documentos para la doble ciudadanía.',
  'services.dual-citizenship.description':
    'Le ayudamos con los trámites de la doble ciudadanía. Le compartimos los requisitos publicados, le ayudamos a reunir los documentos necesarios y completamos los formularios de solicitud con la información que usted nos da. Ya sea que busque reclamar ciudadanía por descendencia, establecer estatus dual a través del matrimonio o mantener lazos de ciudadanía con su país de origen, podemos ayudarle a preparar su solicitud. Para recibir asesoría legal sobre cómo le afecta la doble ciudadanía, consulte a un abogado.',
  'services.us-citizenship.title': 'Ciudadanía Estadounidense',
  'services.us-citizenship.imageAlt':
    'Una mujer sonríe mientras sostiene una bandera pequeña de Estados Unidos y una carpeta.',
  'services.us-citizenship.brief':
    'Ayuda con los formularios de solicitud de naturalización y ciudadanía estadounidense.',
  'services.us-citizenship.description':
    'Dé el siguiente paso hacia la ciudadanía estadounidense con la ayuda de nuestro equipo bilingüe. Completamos el Formulario N-400 con las respuestas que usted nos da, le ayudamos a reunir sus documentos y a estudiar para el examen de educación cívica con preguntas de práctica. Revisamos con usted el formulario completo antes de presentarlo. USCIS decide cada solicitud y no podemos prometer un resultado. Si tiene dudas sobre si califica, consulte a un abogado.',
  'services.global-entry-sentri.title': 'Global Entry/Sentri',
  'services.global-entry-sentri.imageAlt':
    'Varios autos se acercan a un carril SENTRI en el cruce fronterizo.',
  'services.global-entry-sentri.brief':
    'Asistencia con solicitudes para programas de viajeros confiables que agilizan cruces fronterizos.',
  'services.global-entry-sentri.description':
    'Agilice su experiencia de viaje con los programas de viajeros confiables Global Entry y SENTRI. Asistimos con el proceso completo de solicitud para estos programas de la Oficina de Aduanas y Protección Fronteriza de los EE. UU. que agilizan el despacho para viajeros pre-aprobados de bajo riesgo. Global Entry proporciona procesamiento expedito a través de aduanas estadounidenses, mientras que SENTRI ofrece carriles dedicados en la frontera EE. UU.-México. Nuestro servicio incluye completar solicitudes, preparación de documentos, apoyo con verificación de antecedentes y asistencia para programar entrevistas. Le ayudamos a comprender los beneficios del programa, requisitos de elegibilidad y el proceso de renovación. Ahorre horas en la frontera y el aeropuerto con estos valiosos programas.',
  'services.itins.title': 'ITINs',
  'services.itins.imageAlt':
    'Una pluma señala el formulario W-7 para solicitar un número de identificación personal del contribuyente.',
  'services.itins.brief':
    'Solicitudes y renovaciones de Número de Identificación Personal del Contribuyente para presentación de impuestos.',
  'services.itins.description':
    'Obtenga o renueve su Número de Identificación Personal del Contribuyente (ITIN) para propósitos de declaración de impuestos federales. Los ITINs son esenciales para individuos que tienen requisitos de presentación o reporte de impuestos pero no califican para un Número de Seguro Social. Asistimos con nuevas solicitudes de ITIN, renovaciones de números vencidos e ITINs para dependientes. Como Agentes de Aceptación Certificadores autorizados por el IRS, podemos autenticar la mayoría de los documentos originales, por lo que en la mayoría de los casos no tiene que enviarlos por correo al IRS. Para dependientes, solo podemos autenticar pasaportes y actas de nacimiento. Nuestro servicio incluye preparación del Formulario W-7, certificación de documentos y presentación de la solicitud. Revisamos su solicitud con usted antes de presentarla.',
  'services.tourist-visas.title': 'Visas de Turista',
  'services.tourist-visas.imageAlt':
    'Una pareja espera en la sala de abordaje con un pasaporte y un pase de abordar.',
  'services.tourist-visas.brief':
    'Apoyo para solicitudes de visa de turista para visitantes a los Estados Unidos.',
  'services.tourist-visas.description':
    'Planifique su visita a los Estados Unidos con nuestros servicios de apoyo para solicitudes de visa de turista. Ayudamos con solicitudes de visa de visitante B-1/B-2 para turismo, visitas familiares, tratamiento médico o actividades comerciales. Nuestros servicios incluyen completar el formulario DS-160, información general sobre la entrevista de visa, ayuda para reunir los documentos de apoyo y programación de citas consulares. Completamos los formularios con las respuestas que usted nos da y los revisamos con usted antes de presentarlos. Un funcionario consular de EE. UU. decide cada solicitud de visa y no podemos prometer un resultado.',
};
