import type { IconName } from "@/components/ui/icon";

export type Guide = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  icon: IconName;
  tone: string;
  purpose: string;
  requirements: string[];
  documents: string[];
  steps: string[];
  responsible: string;
  timing: string;
  cost: string;
  commonMistakes: string[];
  keywords: string[];
  sources: { label: string; href: string }[];
  actions?: { label: string; href: string; icon: IconName }[];
};

export const guides: Guide[] = [
  {
    slug: "nie",
    title: "Número NIE",
    category: "Identificación",
    summary: "Comprueba si ya tienes un NIE y revisa los pasos para solicitarlo cuando corresponda.",
    icon: "file",
    tone: "blue",
    purpose:
      "El NIE es un número personal de identificación para personas extranjeras. No es una tarjeta física: puede aparecer en una resolución o en otros documentos oficiales.",
    requirements: [
      "Busca primero el número en tu visado, resolución de estancia o documentación de extranjería: en algunos procedimientos se asigna de oficio.",
      "La solicitud a instancia propia se dirige a personas que se relacionan con España por intereses económicos, profesionales, sociales u otros motivos y cumplen los requisitos oficiales.",
      "Si la solicitas desde España, Interior indica que no debes encontrarte en situación irregular y que tienes que explicar el motivo.",
    ],
    documents: [
      "Formulario EX-15 por duplicado, cumplimentado y firmado.",
      "Pasaporte completo, documento de identidad o título de viaje vigente: original y copia.",
      "Justificante del pago de la tasa modelo 790, código 012.",
      "Documento que explique el motivo de la solicitud. Si presenta la solicitud otra persona, también necesita poder suficiente.",
    ],
    steps: [
      "Comprueba si el NIE ya aparece en tu documentación. Si estudias en España, confirma primero si se asignará junto con tu visado o autorización.",
      "Si necesitas pedir la asignación por tu cuenta, completa el EX-15 por duplicado y reúne el documento de identidad, la tasa y la prueba del motivo.",
      "Desde España, presenta la solicitud personalmente o mediante representante en una Oficina de Extranjería o Comisaría de Policía. Revisa en la cita previa si hace falta reservar hora en Barcelona.",
      "Si estás fuera de España, consulta con el consulado español que corresponda a tu residencia. Guarda el justificante de registro.",
    ],
    responsible: "Dirección General de la Policía · información de Extranjería.",
    timing: "Interior señala un máximo de cinco días para resolver y notificar, desde que la solicitud entra en el registro del órgano competente.",
    cost: "Se abona la tasa 790, código 012. Comprueba el importe actual al generar el formulario.",
    commonMistakes: [
      "Confundir el NIE (número) con la TIE (tarjeta física).",
      "Iniciar una segunda solicitud sin comprobar los documentos que ya tienes.",
      "Dar por hecho que todas las solicitudes siguen el mismo canal.",
    ],
    keywords: ["número de identidad extranjero", "ex15", "policía", "documentación", "identificación", "cita previa"],
    sources: [
      {
        label: "Ministerio del Interior · asignación y documentos",
        href: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/extranjeria/regimen-general/documentacion-de-las-personas-extranjeras/index.html",
      },
      {
        label: "Ministerio de Inclusión · descargar EX-15",
        href: "https://www.inclusion.gob.es/documents/d/migraciones/ex15-formulario-solicitud-numero-de-identidad-de-extranjero-y-certificados",
      },
      {
        label: "Policía Nacional · tasa 790, código 012",
        href: "https://sede.policia.gob.es/Tasa790_012/",
      },
      {
        label: "Cita previa de Extranjería",
        href: "https://icp.administracionelectronica.gob.es/icpplus/index.html",
      },
    ],
    actions: [
      { label: "Descargar EX-15", href: "https://www.inclusion.gob.es/documents/d/migraciones/ex15-formulario-solicitud-numero-de-identidad-de-extranjero-y-certificados", icon: "file" },
      { label: "Abrir cita previa", href: "https://icp.administracionelectronica.gob.es/icpplus/index.html", icon: "calendar" },
    ],
  },
  {
    slug: "tie",
    title: "Tarjeta TIE",
    category: "Identificación",
    summary: "Comprueba si te corresponde y organiza la cita, el formulario y el pago.",
    icon: "shield",
    tone: "orange",
    purpose:
      "La TIE es la tarjeta que acredita la situación administrativa en España. La Policía diferencia la tarjeta del documento con el que acreditas tu identidad.",
    requirements: [
      "La Policía indica que las personas con un visado o autorización para permanecer más de seis meses deben solicitar la TIE personalmente.",
      "La solicitud se realiza en la unidad de documentación policial de la provincia de residencia.",
      "La documentación concreta cambia según sea una primera expedición, renovación o duplicado. Confirma el supuesto antes de acudir.",
    ],
    documents: [
      "Formulario EX-17 cumplimentado y firmado. La Policía lo incluye en la lista para la tarjeta de estudiante.",
      "Justificante del pago de la tasa 790, código 012. Selecciona el concepto correspondiente a tu trámite.",
      "Lleva pasaporte o documento de identidad y la resolución o autorización relacionada con la tarjeta. Confirma en la ficha oficial si tu caso requiere fotografía u otro justificante adicional.",
      "Confirmación de la cita para toma de huellas y expedición de tarjeta.",
    ],
    steps: [
      "Comprueba que tu autorización de estancia por estudios supera seis meses y si se trata de una primera expedición o una renovación.",
      "Solicita la cita previa y elige la opción de Policía para toma de huellas y expedición de tarjeta.",
      "Completa el EX-17 y paga la tasa 790-012 del concepto correcto. La cuantía varía según el tipo de tarjeta.",
      "Revisa la ficha oficial para estudiantes, prepara la documentación aplicable y acude personalmente a la oficina indicada en la cita.",
    ],
    responsible: "Policía Nacional · Unidad de Documentación de Barcelona.",
    timing:
      "La Policía indica un plazo de un mes desde la entrada en España o desde la concesión de la autorización, según el supuesto, para estancias superiores a seis meses.",
    cost: "La cuantía depende del tipo de tarjeta. Comprueba el importe vigente al generar la tasa 790, código 012.",
    commonMistakes: [
      "Confundir el número NIE con la tarjeta TIE.",
      "Elegir una cita distinta a expedición o toma de huellas.",
      "Usar una lista de documentos de una renovación para una primera expedición.",
    ],
    keywords: ["huellas", "cita", "policía", "tarjeta de identidad", "estancia estudios"],
    sources: [
      {
        label: "Policía Nacional · tarjeta de estudiantes (EX-17)",
        href: "https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tramite_tarjetaestudiantesextranjeros_inicial_renovacion.php",
      },
      {
        label: "Cita previa de extranjería",
        href: "https://icp.administracionelectronica.gob.es/icpplus/index.html",
      },
      {
        label: "Policía Nacional · tasa 790, código 012",
        href: "https://sede.policia.gob.es/Tasa790_012/",
      },
    ],
    actions: [
      { label: "Pedir cita para huellas", href: "https://icp.administracionelectronica.gob.es/icpplus/index.html", icon: "calendar" },
      { label: "Consultar tasa 790-012", href: "https://sede.policia.gob.es/Tasa790_012/", icon: "file" },
    ],
  },
  {
    slug: "certificado-ue",
    title: "Registro de ciudadanía UE",
    category: "Identificación",
    summary: "Comprueba cuándo debes inscribirte y qué documentos presentar si eres ciudadano/a de la UE, el EEE o Suiza.",
    icon: "globe",
    tone: "blue",
    purpose:
      "El certificado de registro acredita la residencia en España de una persona ciudadana de la UE, del EEE o de Suiza. Al expedirlo, también figura el número NIE.",
    requirements: [
      "Para estancias inferiores a tres meses, el Ministerio del Interior indica que basta con llevar un pasaporte o documento nacional de identidad vigente.",
      "Si vas a residir en España más de tres meses, debes solicitar la inscripción si cumples alguna de las condiciones oficiales.",
      "Si estudias, el Ministerio pide matrícula en un centro reconocido, cobertura sanitaria en España y una declaración de recursos suficientes.",
    ],
    documents: [
      "Formulario EX-18 cumplimentado y firmado.",
      "Pasaporte o documento nacional de identidad vigente, original y copia.",
      "Para estudiantes: justificante de matrícula, seguro médico con cobertura en España y declaración responsable de recursos suficientes.",
      "Justificante del pago de la tasa modelo 790, código 012. Revisa el importe vigente al generarlo.",
    ],
    steps: [
      "Confirma tu nacionalidad y cuánto tiempo residirás en España. La inscripción corresponde a residencias superiores a tres meses, si cumples las condiciones.",
      "Reúne los documentos según tu situación. Si estudias, prepara matrícula, cobertura sanitaria y declaración de recursos.",
      "Completa el EX-18 y paga la tasa 790-012.",
      "Pide cita previa en la provincia donde vivirás y presenta la solicitud personalmente en Extranjería o en la Comisaría indicada.",
      "Hazlo dentro de los tres meses desde tu entrada en España. El Ministerio indica que el certificado se expide de forma inmediata y contiene tu NIE.",
    ],
    responsible: "Oficina de Extranjería o Comisaría de Policía de la provincia de residencia.",
    timing: "Solicitud dentro de los tres meses desde la entrada en España; expedición inmediata al presentar la solicitud, según el Ministerio del Interior.",
    cost: "Tasa modelo 790, código 012. Comprueba el importe vigente en la sede oficial.",
    commonMistakes: [
      "Confundir el certificado de registro UE con la TIE.",
      "Presentar la solicitud sin los documentos específicos de estudiante.",
      "Esperar más de tres meses desde la entrada para iniciar el trámite.",
    ],
    keywords: ["UE", "EEE", "Suiza", "certificado verde", "EX-18", "NIE", "registro ciudadano europeo"],
    sources: [
      {
        label: "Ministerio del Interior · estancia y residencia UE",
        href: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/extranjeria/ciudadanos-de-la-union-europea/estancia-y-residencia",
      },
      {
        label: "Ministerio de Inclusión · descargar EX-18",
        href: "https://ciudadaniaexterior.inclusion.gob.es/documents/d/migraciones/ex18-formulario-inscripcion-en-el-rce-residencia-ciudadano-de-la-ue-editable.pdf",
      },
      {
        label: "Ministerio del Interior · tasa 790, código 012",
        href: "https://sede.policia.gob.es/Tasa790_012/",
      },
      {
        label: "Cita previa de Extranjería",
        href: "https://icp.administracionelectronica.gob.es/icpplus/index.html",
      },
    ],
    actions: [
      { label: "Descargar EX-18", href: "https://ciudadaniaexterior.inclusion.gob.es/documents/d/migraciones/ex18-formulario-inscripcion-en-el-rce-residencia-ciudadano-de-la-ue-editable.pdf", icon: "file" },
      { label: "Pedir cita previa", href: "https://icp.administracionelectronica.gob.es/icpplus/index.html", icon: "calendar" },
    ],
  },
  {
    slug: "empadronamiento",
    title: "Empadronamiento",
    category: "Trámites locales",
    summary: "Solicita el alta en Barcelona y elige la vía según tu vivienda y tus documentos.",
    icon: "map-pin",
    tone: "green",
    purpose:
      "El padrón municipal deja constancia de que resides habitualmente en Barcelona y conecta tu domicilio con determinados servicios y gestiones.",
    requirements: [
      "Necesitas acreditar tu identidad y el domicilio en el que resides. La documentación cambia si eres titular del contrato, vives con otra persona o estás en una residencia.",
      "La solicitud digital requiere identificarte en el portal municipal y firmar electrónicamente.",
      "Si no puedes completar el trámite digital, consulta la atención presencial y pide cita en una Oficina de Atención Ciudadana (OAC).",
    ],
    documents: [
      "Documento de identidad vigente de cada persona que se empadrona. Para personas extranjeras, el Ajuntament admite pasaporte o tarjeta de residencia; puede pedir el certificado NIE a ciudadanía de la UE si ya lo tiene.",
      "Justificante del domicilio: por ejemplo, contrato de alquiler vigente a tu nombre o documento que acredite la propiedad.",
      "Si el contrato está a nombre de otra persona, prepara la autorización para empadronarte y una copia de su documento de identidad.",
      "Revisa la lista oficial para casos distintos, contratos prorrogados o vivienda colectiva; el Ajuntament puede pedir documentación adicional.",
    ],
    steps: [
      "Elige la vía: alta telemática con identificación y firma electrónica, o atención presencial en una OAC con cita previa.",
      "Comprueba en la ficha oficial qué documento de domicilio corresponde a tu vivienda y reúne también la identificación de todas las personas que se empadronan.",
      "En línea, selecciona «Alta en el padrón», completa el formulario, adjunta los documentos y firma la solicitud. En persona, lleva los documentos a la cita de la OAC.",
      "Guarda el justificante. Si los documentos son correctos, el Ajuntament indica que suele enviar la confirmación por correo en unos siete días naturales.",
    ],
    responsible: "Ajuntament de Barcelona · Oficina d'Atenció Ciutadana.",
    timing: "Si los documentos son correctos, el Ajuntament indica una confirmación aproximada de siete días naturales. El plazo máximo de respuesta es de tres meses.",
    cost: "Gratuito.",
    commonMistakes: [
      "Preparar documentos de domicilio que no corresponden al tipo de alojamiento.",
      "Olvidar revisar si el titular de la vivienda debe autorizar o aportar documentos.",
      "Dar por válido un archivo sin comprobar el formato aceptado por la sede.",
    ],
    keywords: ["padrón", "padró", "domicilio", "alquiler", "ayuntamiento", "OAC"],
    sources: [
      {
        label: "Ajuntament de Barcelona · alta en el padrón",
        href: "https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/es/ciudadano/descripcio/T135i/default.html",
      },
      {
        label: "Ajuntament de Barcelona · cita previa OAC",
        href: "https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/portal/channel/PTCIU.html?language=es&stpid=20230001668&style=ciudadano",
      },
    ],
    actions: [
      { label: "Iniciar alta online", href: "https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/es/ciudadano/descripcio/T135i/default.html", icon: "external" },
      { label: "Pedir cita en una OAC", href: "https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/portal/channel/PTCIU.html?language=es&stpid=20230001668&style=ciudadano", icon: "calendar" },
    ],
  },
  {
    slug: "movilidad",
    title: "Tarjeta de movilidad",
    category: "Vida en Barcelona",
    summary: "Compara opciones de transporte y elige una que encaje con tus trayectos.",
    icon: "train",
    tone: "purple",
    purpose:
      "Los títulos integrados permiten usar distintos medios de transporte dentro de las zonas incluidas. La T-usual es personal y válida durante 30 días consecutivos desde su primera validación.",
    requirements: [
      "El precio y la cobertura dependen del título y del número de zonas.",
      "La T-usual requiere llevar un documento identificativo equivalente al registrado.",
      "Comprueba que tu ruta y el aeropuerto, si aplica, están cubiertos por el título elegido.",
    ],
    documents: [
      "Documento identificativo para usar la T-usual.",
      "Soporte compatible: tarjeta, móvil con NFC o soporte disponible mediante T-mobilitat.",
    ],
    steps: [
      "Calcula cuántas zonas usarás con frecuencia.",
      "Compara los títulos vigentes en la web oficial de TMB/ATM.",
      "Compra o carga el soporte disponible y revisa las condiciones de uso.",
    ],
    responsible: "Autoritat del Transport Metropolità · TMB y T-mobilitat.",
    timing: "Compra y activación: consultar canales y disponibilidad actual.",
    cost: "T-usual: desde 22,80 € para 1 zona en 2026. Verifica el precio vigente y las zonas antes de comprar.",
    commonMistakes: [
      "Comprar un abono de menos zonas que las que exige tu trayecto habitual.",
      "No llevar el documento identificativo asociado al soporte.",
      "Asumir que todos los títulos sirven para el metro del aeropuerto.",
    ],
    keywords: ["t-usual", "t-mobilitat", "metro", "bus", "tmb", "atm", "zonas"],
    sources: [
      {
        label: "TMB · T-usual y condiciones",
        href: "https://www.tmb.cat/es/tarifas-metro-bus-barcelona/t-usual",
      },
      {
        label: "TMB · títulos y tarifas vigentes",
        href: "https://www.tmb.cat/es/tarifas-metro-bus-barcelona/precios-titulos-transporte",
      },
    ],
  },
  {
    slug: "tarjeta-sanitaria",
    title: "Tarjeta sanitaria",
    category: "Salud",
    summary: "Descubre cómo solicitar la TSI y qué cambia según tu cobertura.",
    icon: "heart",
    tone: "rose",
    purpose:
      "La Tarjeta Sanitaria Individual (TSI) identifica a la persona usuaria dentro del sistema sanitario público de Cataluña.",
    requirements: [
      "CatSalut establece el empadronamiento en un municipio de Cataluña como requisito básico para recibir la TSI física definitiva.",
      "Si tienes alta en el INSS puedes solicitarla directamente; si no, CatSalut asigna una cobertura según tu situación personal.",
      "El acceso concreto a la asistencia depende de las circunstancias individuales. Pendiente de validación.",
    ],
    documents: [
      "Para solicitarla presencialmente en un CAP, CatSalut indica documento de identificación (DNI, NIE o pasaporte).",
      "Certificado de empadronamiento con fecha de emisión inferior a tres meses, salvo que la administración pueda consultar los datos.",
    ],
    steps: [
      "Confirma si ya tienes derecho sanitario reconocido por el INSS.",
      "Solicita la TSI por internet o en el CAP correspondiente a tu domicilio.",
      "Si no tienes acceso reconocido por el INSS, consulta a CatSalut para conocer la cobertura aplicable.",
    ],
    responsible: "CatSalut · Servei Català de la Salut.",
    timing: "Pendiente de validación; consulta el canal de solicitud.",
    cost: "La tarjeta se envía gratuitamente según CatSalut. La cobertura se determina según tu situación.",
    commonMistakes: [
      "Solicitar la TSI antes de confirmar la situación de cobertura sanitaria.",
      "Usar un certificado de empadronamiento con fecha fuera del periodo que indica CatSalut.",
      "Pensar que el número NIE por sí solo acredita el derecho sanitario.",
    ],
    keywords: ["salud", "catsalut", "tsi", "CAP", "médico", "cobertura"],
    sources: [
      {
        label: "CatSalut · obtención de la primera TSI",
        href: "https://catsalut.gencat.cat/ca/coneix-catsalut/acces-sistema-salut/la-tsi/obtencio-tsi",
      },
    ],
  },
  {
    slug: "vivienda",
    title: "Vivienda",
    category: "Vida en Barcelona",
    summary: "Revisa los básicos antes de firmar y guarda los documentos de tu alojamiento.",
    icon: "house",
    tone: "gold",
    purpose:
      "Una vivienda confirmada facilita el empadronamiento y ayuda a organizar el resto de tu llegada. Revisa el contrato, el estado del piso y los suministros antes de comprometerte.",
    requirements: [
      "Las condiciones dependen del tipo de alojamiento y del contrato.",
      "La guía municipal recomienda comprobar la cédula de habitabilidad y aclarar los servicios básicos.",
      "Los requisitos legales y de alquiler aplicables a cada vivienda están pendientes de validación.",
    ],
    documents: [
      "Contrato o confirmación escrita del alojamiento.",
      "Datos de contacto de la propiedad o agencia y justificantes de pagos.",
      "Pregunta qué documento te permitirá acreditar el domicilio para el padrón.",
    ],
    steps: [
      "Lee las condiciones, duración, gastos y reglas de salida antes de firmar.",
      "Confirma quién figura en el contrato y qué suministros están incluidos.",
      "Guarda contrato, recibos y la información necesaria para el empadronamiento.",
    ],
    responsible: "Ajuntament de Barcelona · Habitatge; el contrato es entre las partes.",
    timing: "Depende de la búsqueda, el acuerdo y el tipo de alojamiento.",
    cost: "Depende de la vivienda y del acuerdo. Pendiente de validación para cada oferta.",
    commonMistakes: [
      "Enviar dinero antes de verificar la vivienda y quién la ofrece.",
      "Firmar sin entender gastos, duración o condiciones de devolución.",
      "No preguntar si el contrato sirve para acreditar el domicilio.",
    ],
    keywords: ["alquiler", "contrato", "habitación", "piso", "suministros", "cédula"],
    sources: [
      {
        label: "Habitatge Barcelona · guía de servicios y vivienda",
        href: "https://habitatge.barcelona/sites/default/files/-guia_serveis_i_ajuts_accessible_es.pdf",
      },
      {
        label: "Ajuntament de Barcelona · información de vivienda",
        href: "https://www.habitatge.barcelona/es",
      },
    ],
  },
  {
    slug: "cuenta-bancaria",
    title: "Cuenta bancaria",
    category: "Vida en Barcelona",
    summary: "Compara condiciones y confirma qué documentación acepta cada entidad antes de solicitar una cuenta.",
    icon: "building",
    tone: "blue",
    purpose: "Una cuenta puede facilitar pagos y gestiones cotidianas. Las condiciones, comisiones y documentos dependen de la entidad y de tu situación de residencia.",
    requirements: [
      "El banco debe identificarte y puede pedir documentación adicional para cumplir sus obligaciones de prevención del blanqueo de capitales.",
      "El Banco de España indica documentos distintos según el caso: por ejemplo, pasaporte o documento nacional y NIE para ciudadanía de la UE, o TIE para personas de fuera de la UE.",
      "Si no tienes residencia, pregunta de antemano qué justificante de no residencia acepta la entidad.",
    ],
    documents: [
      "Documento de identidad vigente; consulta qué acepta la entidad para tu situación.",
      "NIE o TIE, si corresponde a tu caso y a la cuenta solicitada.",
      "La entidad podría pedir justificante de domicilio, ingresos u origen de los fondos. Confirma la lista antes de ir.",
    ],
    steps: [
      "Compara varias entidades: comisiones, tarjeta, transferencias, requisitos y atención en un idioma que te resulte cómodo.",
      "Pregunta si tramitan cuentas para personas residentes o no residentes y qué documentación exacta debes presentar.",
      "Lee la información precontractual y confirma todas las comisiones antes de firmar.",
      "Si no consigues una cuenta habitual, pregunta si puedes solicitar una cuenta de pago básica.",
    ],
    responsible: "Cada entidad financiera; Banco de España para orientación a clientes.",
    timing: "Depende de la entidad y de que aportes la documentación solicitada.",
    cost: "Las comisiones varían según la cuenta. Revisa las condiciones antes de contratar.",
    commonMistakes: [
      "Dar por hecho que todas las entidades aceptan los mismos documentos.",
      "No comprobar comisiones, requisitos de saldo mínimo o condiciones de gratuidad.",
      "No guardar una copia del contrato y la información precontractual.",
    ],
    keywords: ["banco", "cuenta", "IBAN", "comisiones", "no residente", "cuenta básica"],
    sources: [
      {
        label: "Banco de España · documentos para abrir una cuenta",
        href: "https://clientebancario.bde.es/pcb/es/blog/cuales-son-los-tramites-para-abrir-una-cuenta-.html",
      },
      {
        label: "Banco de España · solicitud de cuenta de pago",
        href: "https://clientebancario.bde.es/pcb/es/blog/solicitud-de-apertura-de-cuentas-de-pago.html",
      },
    ],
  },
  {
    slug: "linea-movil",
    title: "Línea móvil y tarjeta SIM",
    category: "Vida en Barcelona",
    summary: "Elige una tarifa según tu estancia, cobertura y uso; revisa sus condiciones antes de contratar.",
    icon: "user",
    tone: "purple",
    purpose: "Una línea local puede ayudarte con llamadas, mapas, trámites y códigos de verificación. Puedes comparar prepago y contrato según cuánto tiempo estarás y cómo usarás los datos.",
    requirements: [
      "La cobertura móvil varía según el operador y la zona. Comprueba la cobertura donde vivirás y estudiarás.",
      "Las condiciones de alta, identificación y pago dependen del operador y de la modalidad contratada.",
      "Revisa precio, datos, llamadas internacionales, roaming, permanencia y cómo cancelar el servicio.",
    ],
    documents: [
      "Documento de identidad vigente que acepte el operador para la modalidad elegida; confírmalo antes de contratar.",
      "Medio de pago para la tarifa o recargas, según las condiciones del operador.",
      "Guarda el contrato o las condiciones de la tarifa y el comprobante de alta.",
    ],
    steps: [
      "Calcula cuántos datos necesitas y si llamarás con frecuencia a otros países.",
      "Compara tarifas prepago y de contrato, incluidos el coste de alta, recargas, roaming y posibles permanencias.",
      "Comprueba la cobertura en Barcelona y en los lugares donde estarás con más frecuencia.",
      "Antes de aceptar, revisa el contrato y guarda el comprobante. En prepago, comprueba cómo consultar saldo y recargar.",
    ],
    responsible: "Operadores de telefonía móvil; Oficina de Atención al Usuario de Telecomunicaciones para derechos y consultas.",
    timing: "El plazo de activación lo establece cada operador y debe constar en sus condiciones.",
    cost: "Depende de la tarifa y el operador. Consulta el precio total y las condiciones vigentes antes de contratar.",
    commonMistakes: [
      "Elegir solo por el precio promocional sin revisar cuándo termina la oferta.",
      "No comprobar cobertura, roaming o llamadas internacionales.",
      "No guardar las condiciones ni revisar cómo cancelar o cambiar de tarifa.",
    ],
    keywords: ["móvil", "SIM", "prepago", "teléfono", "datos", "roaming", "cobertura"],
    sources: [
      {
        label: "Oficina de Atención al Usuario de Telecomunicaciones · telefonía móvil",
        href: "https://usuariosteleco.digital.gob.es/derechos-usuario/telefonia-movil",
      },
      {
        label: "Usuarios Teleco · derechos del usuario",
        href: "https://usuariosteleco.digital.gob.es/derechos-usuario",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
