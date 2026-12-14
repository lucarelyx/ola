export type TaskCategory = "Trámites" | "Vivienda" | "Vida en Barcelona";

export type RouteTask = {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  guideSlug: string;
  statusLabel: string;
};

export type RouteProfile = {
  nationality: string;
  nationalityOther: string;
  spanishCitizenship: string;
  arrival: string;
  situation: string;
  housing: string;
  nie: string;
  tie: string;
  padron: string;
};

export const tasks: RouteTask[] = [
  {
    id: "nie-number",
    title: "Confirma tu número NIE",
    description: "Localiza tu número en la resolución o en tu documentación.",
    category: "Trámites",
    guideSlug: "nie",
    statusLabel: "Pendiente",
  },
  {
    id: "housing-confirm",
    title: "Guarda los datos de tu alojamiento",
    description: "Ten a mano el contrato y confirma cómo acreditarás el domicilio.",
    category: "Vivienda",
    guideSlug: "vivienda",
    statusLabel: "Pendiente",
  },
  {
    id: "tie-review",
    title: "Revisa si necesitas solicitar la TIE",
    description: "Confirma la duración de tu autorización de estancia por estudios.",
    category: "Trámites",
    guideSlug: "tie",
    statusLabel: "Siguiente paso",
  },
  {
    id: "eu-registration",
    title: "Comprueba si te corresponde el registro UE",
    description: "Revisa el certificado de registro para una estancia superior a tres meses.",
    category: "Trámites",
    guideSlug: "certificado-ue",
    statusLabel: "Por confirmar",
  },
  {
    id: "padron-docs",
    title: "Prepara el empadronamiento",
    description: "Comprueba qué documentos del domicilio corresponden a tu caso.",
    category: "Trámites",
    guideSlug: "empadronamiento",
    statusLabel: "Pendiente",
  },
  {
    id: "health-card",
    title: "Comprueba tu acceso a la TSI",
    description: "Consulta qué cobertura aplica y dónde solicitar la tarjeta.",
    category: "Trámites",
    guideSlug: "tarjeta-sanitaria",
    statusLabel: "Pendiente",
  },
  {
    id: "transport-pass",
    title: "Elige un título de transporte",
    description: "Compara zonas y trayectos para escoger el abono adecuado.",
    category: "Vida en Barcelona",
    guideSlug: "movilidad",
    statusLabel: "Pendiente",
  },
  {
    id: "bank-account",
    title: "Compara opciones de cuenta bancaria",
    description: "Revisa documentación, comisiones y condiciones antes de elegir.",
    category: "Vida en Barcelona",
    guideSlug: "cuenta-bancaria",
    statusLabel: "Pendiente",
  },
  {
    id: "mobile-line",
    title: "Elige una línea móvil",
    description: "Compara cobertura, datos, precio y condiciones de la tarifa.",
    category: "Vida en Barcelona",
    guideSlug: "linea-movil",
    statusLabel: "Pendiente",
  },
];

function isEuCitizenSituation(situation: string) {
  return situation === "Ciudadanía de la Unión Europea"
    || situation === "Ciudadanía de la UE, del EEE o de Suiza"
    || situation === "Ciudadanía de Islandia, Liechtenstein, Noruega o Suiza";
}

const europeanNationalities = new Set([
  "alemania", "austria", "belgica", "bulgaria", "chipre", "croacia", "dinamarca",
  "eslovaquia", "eslovenia", "estonia", "finlandia", "francia", "grecia", "hungria",
  "irlanda", "islandia", "italia", "letonia", "liechtenstein", "lituania", "luxemburgo",
  "malta", "noruega", "paises bajos", "polonia", "portugal", "republica checa", "rumania",
  "suecia", "suiza",
]);

function normalizedCountryName(value: string) {
  return value.trim().toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function getCitizenshipRoute(profile: RouteProfile) {
  const nationality = profile.nationality === "Otra nacionalidad" ? profile.nationalityOther : profile.nationality;
  const country = normalizedCountryName(nationality);
  if (country === "espana" || profile.spanishCitizenship === "Sí") return "spanish" as const;
  if (isEuCitizenSituation(profile.situation) || europeanNationalities.has(country)) return "eu" as const;
  return "other" as const;
}

export function getTasksForProfile(profile: RouteProfile) {
  const citizenshipRoute = getCitizenshipRoute(profile);
  const isSpanishCitizen = citizenshipRoute === "spanish";
  const isEuCitizen = citizenshipRoute === "eu";
  const noTieAccordingToProfile = profile.tie === "No aplica a mi situación";

  const visibleTasks = tasks.filter((task) => {
    if (task.id === "nie-number" && isSpanishCitizen) return false;
    if (task.id === "tie-review" && (isSpanishCitizen || isEuCitizen || noTieAccordingToProfile)) return false;
    if (task.id === "eu-registration" && !isEuCitizen) return false;
    return true;
  });

  const personalizedTasks = visibleTasks.map((task) => {
    if (task.id === "housing-confirm" && (profile.housing.startsWith("Sí") || profile.housing.startsWith("Tengo"))) {
      return {
        ...task,
        title: "Prepara el justificante de tu alojamiento",
        description: "Confirma qué documento te servirá para acreditar el domicilio en el padrón.",
        statusLabel: "Revisar documento",
      };
    }

    if (task.id === "housing-confirm" && profile.housing === "Estoy buscando alojamiento") {
      return {
        ...task,
        title: "Busca un alojamiento que puedas acreditar",
        description: "Antes de reservar, pregunta qué documento podrás usar para el padrón.",
        statusLabel: "En búsqueda",
      };
    }

    if (task.id === "nie-number" && profile.nie.startsWith("Sí")) {
      return {
        ...task,
        title: "Guarda el documento donde aparece tu NIE",
        description: "Ten a mano la resolución, certificado u otro documento oficial con tu número.",
        statusLabel: "Revisar documento",
      };
    }

    if (task.id === "nie-number" && profile.nie === "No lo sé") {
      return {
        ...task,
        title: "Confirma si ya te asignaron un NIE",
        description: "Revisa tu visado y documentos de extranjería antes de iniciar una solicitud.",
        statusLabel: "Por confirmar",
      };
    }

    if (task.id === "tie-review" && profile.tie.startsWith("Sí")) {
      return {
        ...task,
        title: "Comprueba la vigencia de tu TIE",
        description: "Revisa la fecha de caducidad y guarda la resolución asociada.",
        statusLabel: "Revisar vigencia",
      };
    }

    if (task.id === "tie-review" && profile.tie === "No lo sé") {
      return {
        ...task,
        title: "Confirma si necesitas solicitar la TIE",
        description: "Comprueba el tipo y la duración de tu autorización en la guía oficial.",
        statusLabel: "Por confirmar",
      };
    }

    if (task.id === "padron-docs" && profile.housing === "Estoy buscando alojamiento") {
      return {
        ...task,
        title: "Completa el empadronamiento cuando tengas domicilio",
        description: "Cuando confirmes dónde vivirás, revisa qué justificante de domicilio necesitas para el padrón.",
        statusLabel: "Pendiente",
      };
    }

    if (task.id === "padron-docs" && profile.padron.startsWith("Sí")) {
      return {
        ...task,
        title: "Guarda tu justificante del padrón",
        description: "Conserva el volante o certificado para las gestiones que puedan pedirlo.",
        statusLabel: "Guardar justificante",
      };
    }

    return task;
  });

  const identitySteps = isEuCitizen ? ["eu-registration", "nie-number"] : ["nie-number", "tie-review"];
  let order: string[];

  if (isSpanishCitizen) {
    order = ["housing-confirm", "padron-docs", "health-card", "transport-pass", "bank-account", "mobile-line"];
  } else if (profile.arrival === "Ya estoy en Barcelona") {
    order = isEuCitizen
      ? ["housing-confirm", "eu-registration", "padron-docs", "nie-number", "health-card", "transport-pass", "bank-account", "mobile-line"]
      : profile.situation === "Estancia por estudios"
        ? ["tie-review", "housing-confirm", "padron-docs", "nie-number", "health-card", "transport-pass", "bank-account", "mobile-line"]
        : ["housing-confirm", "padron-docs", "nie-number", "tie-review", "health-card", "transport-pass", "bank-account", "mobile-line"];
  } else if (profile.arrival === "Más adelante") {
    order = ["housing-confirm", "mobile-line", "bank-account", ...identitySteps, "padron-docs", "health-card", "transport-pass"];
  } else {
    order = ["housing-confirm", ...identitySteps, "padron-docs", "mobile-line", "bank-account", "transport-pass", "health-card"];
  }

  const rank = new Map(order.map((taskId, index) => [taskId, index]));
  return personalizedTasks.sort((first, second) => (rank.get(first.id) ?? 99) - (rank.get(second.id) ?? 99));
}

export function getRoutePersonalizationNote(profile: RouteProfile) {
  if (!profile.arrival && !profile.situation && !profile.nationality) {
    return "Completa tu perfil para ordenar los pasos según tu llegada y situación.";
  }

  const citizenshipRoute = getCitizenshipRoute(profile);
  if (citizenshipRoute === "spanish") {
    return "Según tu nacionalidad española, la ruta omite los pasos de NIE y TIE.";
  }

  if (citizenshipRoute === "eu") {
    return "Según la nacionalidad o ciudadanía que indicaste, la ruta muestra el registro UE/EEE/Suiza en lugar de la guía de TIE. Comprueba en la guía las condiciones y el plazo aplicables.";
  }

  if (profile.tie === "No aplica a mi situación") {
    return "Según tu respuesta, la ruta omite el paso de TIE. Puedes actualizarlo desde tu perfil.";
  }

  if (profile.situation === "Estancia por estudios") {
    return "Incluimos la guía de TIE según tu situación de estudios. Confirma la duración de tu autorización y el plazo aplicable.";
  }

  if (profile.arrival === "Ya estoy en Barcelona") {
    return "Como ya estás en Barcelona, priorizamos los pasos que dependen de tu domicilio y documentación.";
  }

  if (profile.arrival) {
    return "Como aún no has llegado, priorizamos la preparación del alojamiento y los documentos.";
  }

  return "El orden usa las respuestas que indicaste en tu perfil. Confirma en cada guía si el trámite aplica a tu caso.";
}
