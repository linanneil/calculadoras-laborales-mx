import {
  AGUINALDO_DESCRIPTION,
  AGUINALDO_DISCLAIMER,
  AGUINALDO_QUICK_ANSWER,
  AGUINALDO_QUICK_ANSWER_HTML,
  aguinaldoFaqs,
  aguinaldoFormulaCards,
  aguinaldoSections,
  aguinaldoSources,
} from "./aguinaldoContent";
import {
  extraToolFaqs,
  finiquitoSections,
  liquidacionSections,
  sdiSections,
  vacacionesSections,
} from "./toolContent";
import { pagePath, RELEASE_UPDATED_DATE, RELEASE_UPDATED_ISO } from "./site";

export type PageKind = "tool" | "article" | "legal";
export type ToolKind = "finiquito" | "liquidacion" | "aguinaldo" | "vacaciones" | "sdi";

/** Página estática de redirección para rutas consolidadas en GitHub Pages. */
export type RedirectPage = {
  slug: string;
  targetSlug: string;
  title: string;
  label: string;
};

/** Pregunta frecuente. `answer` alimenta el JSON-LD; `answerHtml` es el texto visible si hay enlace. */
export type PageFaq = {
  question: string;
  answer: string;
  answerHtml?: string;
};

/** Bloque editorial. Si hay `html`, la plantilla lo muestra en lugar del párrafo `body`. */
export type PageSection = {
  title: string;
  body: string;
  html?: string;
};

export type SitePage = {
  slug: string;
  kind: PageKind;
  tool?: ToolKind;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** HTML opcional para sustituir el párrafo de introducción. */
  introHtml?: string;
  quickAnswer?: string;
  /** HTML de la respuesta rápida. El texto plano sigue en `quickAnswer`. */
  quickAnswerHtml?: string;
  sections: PageSection[];
  formulaCards?: { label: string; formula: string; note: string }[];
  faqs?: PageFaq[];
  sources?: { label: string; url: string }[];
  /** Fecha visible de revisión de esta página, si difiere de la fecha global del sitio. */
  updatedDate?: string;
  /** Línea visible de actualización bajo el H1 (por ejemplo, en privacidad). */
  updatedDateNotice?: string;
  /** Fecha ISO de revisión de esta página, si difiere de la fecha global del sitio. */
  updatedIso?: string;
  /** Sustituye el aviso genérico al pie del artículo. */
  disclaimer?: string;
};

const UPDATED_SLUGS = new Set([
  "calculadora-finiquito",
  "calculadora-sueldo-diario-integrado",
  "calculadora-vacaciones",
  "checklist-antes-firmar-finiquito",
  "como-calcular-finiquito-mexico",
  "finiquito-trabajador-confianza",
  "isr-finiquito-mexico",
  "que-pasa-si-no-me-pagan-finiquito",
  "recibo-finiquito-que-debe-incluir",
  "salario-diario-integrado-ejemplo",
  "salario-pendiente-finiquito",
  "about",
  "contact",
  "privacy-policy",
]);

export const redirectPages: RedirectPage[] = [
  "calculadora-finiquito-cdmx",
  "calculadora-finiquito-puebla",
  "calculadora-finiquito-edomex",
  "calculadora-finiquito-guadalajara",
  "calculadora-finiquito-monterrey",
  "calculadora-finiquito-tijuana",
  "calculadora-finiquito-veracruz",
].map((slug) => ({
  slug,
  targetSlug: "calculadora-finiquito",
  title: "Redirección a Calculadora de finiquito | Calculadoras Laborales MX",
  label: "Calculadora de finiquito 2026",
})).concat([
  {
    slug: "finiquito-renuncia-voluntaria",
    targetSlug: "finiquito-por-renuncia-mexico",
    title: "Redirección a Finiquito por renuncia en México | Calculadoras Laborales MX",
    label: "Finiquito por renuncia en México 2026",
  },
]);

const officialSources = [
  {
    label: "Ley Federal del Trabajo, Cámara de Diputados",
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf",
  },
  {
    label: "PROFEDET: renuncia y despido",
    url: "https://www.profedet.gob.mx/profedet/prensa/asesoria_despido.html",
  },
  {
    label: "CONASAMI: salarios mínimos 2026",
    url: "https://www.gob.mx/conasami/articulos/incremento-a-los-salarios-minimos-para-2026?idiom=es",
  },
];

const commonFaq = [
  {
    question: "¿Este cálculo sustituye a una asesoría legal?",
    answer:
      "No. Es una estimación educativa con reglas generales de México. Un caso real puede cambiar por contrato, prestaciones superiores, convenios, impuestos o una resolución laboral.",
  },
  {
    question: "¿Los importes ya incluyen impuestos?",
    answer:
      "No necesariamente. La versión inicial muestra importes brutos estimados. Revisa el tratamiento fiscal aplicable antes de tomar una decisión.",
  },
];

const toolFaqs: Record<ToolKind, PageFaq[]> = {
  finiquito: [
    {
      question: "¿Cuánto me toca de finiquito si renuncio en México?",
      answer:
        "Depende de tu salario diario, fecha de ingreso, fecha de salida, días pendientes de pago, aguinaldo proporcional, vacaciones proporcionales y prima vacacional. La calculadora separa esos conceptos para obtener una estimación bruta.",
    },
    {
      question: "¿El finiquito incluye liquidación o indemnización?",
      answer:
        "No siempre. El finiquito cubre prestaciones pendientes o proporcionales. La liquidación o indemnización se revisa en escenarios como despido injustificado o acuerdo con indemnización.",
    },
    extraToolFaqs.finiquito,
    ...commonFaq,
  ],
  liquidacion: [
    {
      question: "¿Cómo se calcula una liquidación por despido en México?",
      answer:
        "Una estimación común separa indemnización de tres meses, 20 días por año cuando corresponda, prima de antigüedad y finiquito. El resultado depende del salario diario, antigüedad y documentos del caso.",
    },
    {
      question: "¿La liquidación siempre incluye 20 días por año?",
      answer:
        "No en todos los escenarios. Puede depender de la vía legal, del tipo de despido y del acuerdo o resolución aplicable. Por eso conviene revisar este concepto separado del finiquito.",
    },
    extraToolFaqs.liquidacion,
    ...commonFaq,
  ],
  aguinaldo: aguinaldoFaqs,
  vacaciones: [
    {
      question: "¿Qué pasa con mis vacaciones si renuncio?",
      answer:
        "Se revisan vacaciones proporcionales del ciclo actual y prima vacacional. Si tienes vacaciones de ciclos anteriores no disfrutadas, debes agregarlas con soporte documental.",
    },
    {
      question: "¿Cómo se calcula la prima vacacional en el finiquito?",
      answer:
        "La prima vacacional mínima se estima como 25% del importe de vacaciones. Algunas empresas pagan un porcentaje mayor por contrato o política interna.",
    },
    extraToolFaqs.vacaciones,
    ...commonFaq,
  ],
  sdi: [
    {
      question: "¿Para qué sirve el salario diario integrado?",
      answer:
        "El salario diario integrado ayuda a estimar una base que incluye salario y prestaciones mínimas como aguinaldo, vacaciones y prima vacacional. Es una referencia, no una auditoría formal de nómina.",
    },
    {
      question: "¿El SDI incluye bonos, comisiones o vales?",
      answer:
        "Esta calculadora inicial no incluye variables, bonos, comisiones ni prestaciones superiores. Si esos conceptos aplican, revísalos con recibos de nómina o con el área de nómina.",
    },
    extraToolFaqs.sdi,
    ...commonFaq,
  ],
};

export const pages: SitePage[] = [
  {
    slug: "calculadora-finiquito",
    kind: "tool",
    tool: "finiquito",
    title: "Calculadora de finiquito 2026 México: conceptos y ejemplos",
    description:
      "Calcula un finiquito estimado en México con salario pendiente, aguinaldo proporcional, vacaciones y prima vacacional.",
    h1: "Calculadora de finiquito 2026",
    intro:
      "Estima el finiquito por renuncia o término de relación laboral en México. Ingresa salario diario, fechas y días pendientes para ver el desglose.",
    quickAnswer:
      "El finiquito en México se estima sumando salario pendiente, aguinaldo proporcional, vacaciones proporcionales y prima vacacional. Captura salario diario, fechas reales y días no pagados para obtener un desglose bruto en MXN antes de revisar o firmar un recibo.",
    sections: finiquitoSections(),
    formulaCards: [
      {
        label: "Salario pendiente",
        formula: "salario diario x días pendientes de pago",
        note: "Solo incluye días ya trabajados que aún no aparecen pagados en nómina.",
      },
      {
        label: "Aguinaldo proporcional",
        formula: "salario diario x 15 x días trabajados en el año / días del año",
        note: "Usa 15 días como mínimo legal; puede ser mayor si tu contrato ofrece más.",
      },
      {
        label: "Vacaciones y prima",
        formula: "vacaciones proporcionales x salario diario + 25% de prima",
        note: "La prima vacacional mínima se estima con 25% sobre vacaciones.",
      },
    ],
    faqs: toolFaqs.finiquito,
    sources: officialSources,
    updatedDate: RELEASE_UPDATED_DATE,
    updatedIso: RELEASE_UPDATED_ISO,
  },
  {
    slug: "calculadora-liquidacion",
    kind: "tool",
    tool: "liquidacion",
    title: "Calculadora de liquidación 2026: despido e indemnización",
    description:
      "Estima liquidación por despido en México con indemnización constitucional, 20 días por año, prima de antigüedad y finiquito.",
    h1: "Calculadora de liquidación por despido",
    intro:
      "Herramienta para estimar una liquidación laboral en México cuando existe despido. Incluye conceptos comunes de indemnización y finiquito.",
    quickAnswer:
      "Una liquidación por despido puede incluir indemnización de tres meses, 20 días por año cuando corresponda, prima de antigüedad y prestaciones pendientes. Usa el resultado como estimación inicial y pide siempre un desglose por concepto.",
    sections: liquidacionSections(),
    formulaCards: [
      {
        label: "Indemnización constitucional",
        formula: "salario diario x 90 días",
        note: "Se usa en estimaciones de despido injustificado con indemnización.",
      },
      {
        label: "20 días por año",
        formula: "salario diario x 20 x años trabajados",
        note: "El resultado depende de la antigüedad reconocida y del escenario legal.",
      },
      {
        label: "Prima de antigüedad",
        formula: "salario topado x 12 x años trabajados",
        note: "La calculadora aplica un tope de dos salarios mínimos diarios.",
      },
    ],
    faqs: toolFaqs.liquidacion,
    sources: officialSources,
  },
  {
    slug: "calculadora-aguinaldo",
    kind: "tool",
    tool: "aguinaldo",
    title: "Calculadora de aguinaldo 2026 México: proporcional e ISR",
    description: AGUINALDO_DESCRIPTION,
    h1: "Calculadora de aguinaldo proporcional",
    intro:
      "Calcula un aguinaldo bruto estimado con el mínimo legal de 15 días para trabajadores del sector privado en México. Captura el salario diario y las fechas; la herramienta no descuenta ISR.",
    quickAnswer: AGUINALDO_QUICK_ANSWER,
    quickAnswerHtml: AGUINALDO_QUICK_ANSWER_HTML,
    sections: aguinaldoSections(),
    formulaCards: aguinaldoFormulaCards,
    faqs: aguinaldoFaqs,
    sources: aguinaldoSources,
    updatedIso: "2026-11-03",
    disclaimer: AGUINALDO_DISCLAIMER,
  },
  {
    slug: "calculadora-vacaciones",
    kind: "tool",
    tool: "vacaciones",
    title: "Calculadora de vacaciones 2026 México y prima vacacional",
    description:
      "Estima vacaciones proporcionales y prima vacacional mínima en México con la tabla vigente de días de vacaciones.",
    h1: "Calculadora de vacaciones proporcionales",
    intro:
      "Calcula vacaciones proporcionales y prima vacacional mínima del 25% según antigüedad.",
    quickAnswer:
      "Las vacaciones proporcionales se estiman con los días de vacaciones que corresponden por antigüedad y los días trabajados del ciclo. La prima vacacional mínima se calcula como 25% del importe de vacaciones, salvo que tu empresa pague más.",
    sections: vacacionesSections(),
    formulaCards: [
      {
        label: "Días proporcionales",
        formula: "días anuales según antigüedad x días del ciclo trabajado / 365",
        note: "La tabla inicia con 12 días el primer año y crece por antigüedad.",
      },
      {
        label: "Importe de vacaciones",
        formula: "días proporcionales x salario diario",
        note: "El salario usado debe corresponder al dato bruto que capturas.",
      },
      {
        label: "Prima vacacional",
        formula: "importe de vacaciones x 25%",
        note: "25% es el mínimo legal; algunas empresas pagan un porcentaje mayor.",
      },
    ],
    faqs: toolFaqs.vacaciones,
    sources: officialSources,
    updatedDate: RELEASE_UPDATED_DATE,
    updatedIso: RELEASE_UPDATED_ISO,
  },
  {
    slug: "calculadora-sueldo-diario-integrado",
    kind: "tool",
    tool: "sdi",
    title: "Calculadora de salario diario integrado (SDI) 2026 México",
    description:
      "Calcula salario diario integrado estimado con aguinaldo, vacaciones y prima vacacional mínima en México.",
    h1: "Calculadora de salario diario integrado",
    intro:
      "Obtén un SDI estimado a partir del salario diario y la antigüedad. Es útil para revisar bases laborales y de seguridad social.",
    quickAnswer:
      "El salario diario integrado estimado suma al salario diario la parte diaria de aguinaldo, vacaciones y prima vacacional mínima. Sirve como referencia rápida, pero no reemplaza una revisión formal de nómina o seguridad social.",
    sections: sdiSections(),
    formulaCards: [
      {
        label: "Factor básico",
        formula: "1 + aguinaldo diario + vacaciones con prima diaria",
        note: "Es una aproximación con prestaciones mínimas y antigüedad capturada.",
      },
      {
        label: "SDI estimado",
        formula: "salario diario x factor de integración",
        note: "No incluye variables, bonos, comisiones ni prestaciones superiores.",
      },
    ],
    faqs: toolFaqs.sdi,
    sources: officialSources,
    updatedDate: RELEASE_UPDATED_DATE,
    updatedIso: RELEASE_UPDATED_ISO,
  },
  article("finiquito-por-renuncia-mexico", "Finiquito por renuncia en México 2026", "Qué conceptos revisar si renuncias en México: salario pendiente, aguinaldo, vacaciones y prima vacacional."),
  article("liquidacion-por-despido-injustificado", "Liquidación por despido injustificado en México", "Conceptos frecuentes en una separación por despido y diferencias frente al finiquito."),
  article("isr-finiquito-mexico", "ISR en finiquito: qué considerar en México", "Puntos básicos sobre impuestos en pagos laborales y por qué esta herramienta muestra estimaciones brutas."),
  article("vacaciones-proporcionales-mexico", "Vacaciones proporcionales en México 2026", "Tabla, fórmula y ejemplo para calcular vacaciones proporcionales y prima vacacional."),
  article("aguinaldo-proporcional-renuncia", "Aguinaldo proporcional por renuncia", "Cómo estimar aguinaldo cuando la relación laboral termina antes de diciembre."),
  article("prima-vacacional-mexico", "Prima vacacional en México: mínimo y ejemplo", "Explicación simple de la prima vacacional mínima del 25% y cómo se calcula."),
  article("salario-diario-integrado-ejemplo", "Salario diario integrado: ejemplo 2026", "Ejemplo práctico de factor de integración con prestaciones mínimas."),
  article("diferencia-finiquito-liquidacion", "Diferencia entre finiquito y liquidación", "Comparación clara entre pagos por término normal, renuncia y despido."),
  article("como-calcular-finiquito-mexico", "Cómo calcular finiquito en México paso a paso", "Guía práctica para revisar salario pendiente, aguinaldo, vacaciones y prima vacacional antes de firmar."),
  article("finiquito-con-salario-variable", "Finiquito con salario variable o comisiones", "Cómo preparar una estimación cuando tu ingreso incluye comisiones, bonos o pagos variables."),
  article("finiquito-menos-de-un-ano", "Finiquito con menos de un año trabajado", "Qué conceptos proporcionales revisar si la relación laboral duró semanas o meses."),
  article("finiquito-un-ano-trabajado", "Finiquito por un año trabajado: ejemplo", "Ejemplo orientativo para entender prestaciones proporcionales al terminar después de un año."),
  article("renuncia-sin-preaviso-finiquito", "Renuncia sin preaviso: ¿afecta el finiquito?", "Puntos importantes sobre renuncia, pagos pendientes y documentos que conviene revisar."),
  article("despido-y-firma-de-renuncia", "Despido y firma de renuncia: qué revisar", "Señales de alerta cuando una empresa pide firmar renuncia después de una separación."),
  article("liquidacion-tres-meses-salario", "Liquidación de tres meses de salario en México", "Explicación de la indemnización constitucional y cómo se diferencia de otros conceptos."),
  article("veinte-dias-por-ano-liquidacion", "20 días por año en liquidación laboral", "Cuándo aparece este concepto en estimaciones de liquidación y por qué debe separarse del finiquito."),
  article("prima-antiguedad-finiquito-liquidacion", "Prima de antigüedad en finiquito y liquidación", "Reglas generales, tope de salario y situaciones frecuentes donde conviene revisarla."),
  article("salario-pendiente-finiquito", "Salario pendiente en el finiquito", "Cómo identificar días trabajados no pagados y separarlos de prestaciones proporcionales."),
  article("recibo-finiquito-que-debe-incluir", "Recibo de finiquito: qué debe incluir", "Lista de conceptos y datos que conviene revisar antes de aceptar un pago final."),
  article("finiquito-trabajador-confianza", "Finiquito para trabajador de confianza", "Puntos de revisión para personal de confianza con prestaciones, bonos o salario variable."),
  article("vacaciones-no-disfrutadas-finiquito", "Vacaciones no disfrutadas en finiquito", "Cómo revisar días pendientes de vacaciones y prima vacacional al terminar la relación laboral."),
  article("aguinaldo-por-dias-trabajados", "Aguinaldo por días trabajados: fórmula", "Fórmula proporcional para estimar aguinaldo cuando no se trabajó todo el año."),
  article("checklist-antes-firmar-finiquito", "Checklist antes de firmar finiquito", "Lista breve de documentos, conceptos y alertas antes de firmar un finiquito o convenio."),
  article("como-calcular-liquidacion-por-despido", "Cómo calcular liquidación por despido en México", "Guía práctica para separar indemnización, prima de antigüedad y prestaciones adeudadas tras un despido."),
  article("cuanto-me-toca-de-finiquito", "Cuánto me toca de finiquito en México", "Datos necesarios para estimar cuánto podría corresponderte de finiquito antes de firmar un recibo."),
  article("finiquito-si-trabaje-6-meses", "Finiquito si trabajé 6 meses en México", "Ejemplo y conceptos proporcionales comunes cuando la relación laboral duró aproximadamente seis meses."),
  article("aguinaldo-si-renuncio-antes-de-diciembre", "Aguinaldo si renuncio antes de diciembre", "Cómo estimar el aguinaldo proporcional cuando sales de la empresa antes del pago anual."),
  article("vacaciones-si-renuncio", "Vacaciones si renuncio: qué pasa con los días pendientes", "Cómo revisar vacaciones proporcionales, vacaciones no disfrutadas y prima vacacional al renunciar."),
  article("me-pueden-obligar-a-firmar-renuncia", "¿Me pueden obligar a firmar renuncia?", "Señales de alerta si te piden firmar una renuncia y qué documentos conviene revisar antes de aceptar."),
  article("que-pasa-si-no-me-pagan-finiquito", "¿Qué pasa si no me pagan finiquito en México?", "Pasos prácticos para documentar el adeudo, pedir desglose y buscar orientación si no recibes tu finiquito."),
  article("prima-vacacional-en-finiquito", "Prima vacacional en finiquito: cómo se calcula", "Explicación de la prima vacacional dentro del finiquito y su relación con vacaciones proporcionales."),
  article("liquidacion-con-salario-minimo", "Liquidación con salario mínimo en México", "Cómo estimar conceptos de liquidación cuando el salario diario se acerca al salario mínimo vigente."),
  {
    ...legal(
      "about",
      "Acerca de Calculadoras Laborales MX",
      "Calculadoras Laborales MX (herramientaslaborales.com) es un sitio independiente de herramientas gratuitas para estimar prestaciones laborales comunes en México: finiquito, liquidación por despido, aguinaldo, vacaciones y prima vacacional, y salario diario integrado.",
    ),
    description:
      "Conoce qué hace Calculadoras Laborales MX, cómo trabajamos con fuentes oficiales de México y el alcance de nuestras herramientas.",
  },
  {
    ...legal(
      "contact",
      "Contacto",
      "¿Tienes una corrección, una duda sobre el funcionamiento de las calculadoras o una consulta de privacidad? Escríbenos a service@herramientaslaborales.com.",
    ),
    description:
      "Contacto de Calculadoras Laborales MX para correcciones editoriales, funcionamiento de calculadoras y consultas de privacidad.",
    introHtml:
      '<p class="lead">¿Tienes una corrección, una duda sobre el funcionamiento de las calculadoras o una consulta de privacidad? Escríbenos a:</p><p class="contact-email"><a href="mailto:service@herramientaslaborales.com"><strong>service@herramientaslaborales.com</strong></a></p>',
  },
  {
    ...legal(
      "privacy-policy",
      "Política de privacidad",
      "Calculadoras Laborales MX (herramientaslaborales.com) ofrece calculadoras y guías gratuitas para estimar prestaciones laborales en México. Esta política explica qué datos se tratan cuando visitas el sitio.",
    ),
    description:
      "Política de privacidad de Calculadoras Laborales MX: datos locales en el navegador, analítica, publicidad de Google AdSense, cookies y contacto.",
    updatedDateNotice: `Última actualización: ${RELEASE_UPDATED_DATE}`,
    disclaimer:
      "Los cálculos de este sitio son estimaciones informativas para México. No sustituyen asesoría legal, fiscal o contable.",
  },
  legal("terms", "Términos de uso", "Condiciones generales para usar este sitio y sus herramientas."),
  legal("disclaimer", "Aviso legal", "Limitaciones importantes sobre cálculos laborales, legales y fiscales."),
  legal("metodologia", "Metodología de cálculo", "Cómo calculamos estimaciones laborales, qué fuentes usamos y qué limitaciones aplican."),
  legal("politica-editorial", "Política editorial", "Criterios editoriales, actualización de contenido y manejo de correcciones."),
];

export const toolPages = pages.filter((page) => page.kind === "tool");
export const articlePages = pages.filter((page) => page.kind === "article");
export const legalPages = pages.filter((page) => page.kind === "legal");

export const guideGroups = [
  {
    title: "Guías de finiquito",
    description: "Renuncia, salario pendiente, recibo de finiquito y pagos proporcionales.",
    toolSlug: "calculadora-finiquito",
    slugs: [
      "finiquito-por-renuncia-mexico",
      "cuanto-me-toca-de-finiquito",
      "finiquito-si-trabaje-6-meses",
      "finiquito-menos-de-un-ano",
      "finiquito-un-ano-trabajado",
      "renuncia-sin-preaviso-finiquito",
      "salario-pendiente-finiquito",
      "recibo-finiquito-que-debe-incluir",
      "checklist-antes-firmar-finiquito",
      "que-pasa-si-no-me-pagan-finiquito",
    ],
  },
  {
    title: "Guías de liquidación y despido",
    description: "Despido, indemnización, tres meses, 20 días por año y prima de antigüedad.",
    toolSlug: "calculadora-liquidacion",
    slugs: [
      "liquidacion-por-despido-injustificado",
      "como-calcular-liquidacion-por-despido",
      "despido-y-firma-de-renuncia",
      "me-pueden-obligar-a-firmar-renuncia",
      "liquidacion-tres-meses-salario",
      "veinte-dias-por-ano-liquidacion",
      "prima-antiguedad-finiquito-liquidacion",
      "liquidacion-con-salario-minimo",
      "diferencia-finiquito-liquidacion",
    ],
  },
  {
    title: "Guías de aguinaldo y vacaciones",
    description: "Aguinaldo proporcional, vacaciones pendientes y prima vacacional.",
    toolSlug: "calculadora-aguinaldo",
    slugs: [
      "aguinaldo-proporcional-renuncia",
      "aguinaldo-por-dias-trabajados",
      "aguinaldo-si-renuncio-antes-de-diciembre",
      "vacaciones-proporcionales-mexico",
      "vacaciones-si-renuncio",
      "vacaciones-no-disfrutadas-finiquito",
      "prima-vacacional-mexico",
      "prima-vacacional-en-finiquito",
    ],
  },
  {
    title: "Guías por salario y casos especiales",
    description: "Casos prácticos para salario variable, trabajador de confianza, ISR y salario diario integrado.",
    toolSlug: "calculadora-sueldo-diario-integrado",
    slugs: [
      "finiquito-con-salario-variable",
      "finiquito-trabajador-confianza",
      "salario-diario-integrado-ejemplo",
      "isr-finiquito-mexico",
      "como-calcular-finiquito-mexico",
    ],
  },
];

export function getPageBySlug(slug: string): SitePage | undefined {
  return pages.find((page) => page.slug === slug);
}

/**
 * Sidebar order for the prima-vacacional finiquito guide.
 * Titles stay the existing page h1 values; this list only chooses slugs.
 */
const PRIMA_VACACIONAL_FINIQUITO_RELATED = [
  "calculadora-vacaciones",
  "calculadora-finiquito",
  "prima-vacacional-mexico",
  "vacaciones-proporcionales-mexico",
  "vacaciones-no-disfrutadas-finiquito",
];

export function getRelatedPages(page: SitePage, limit = 4): SitePage[] {
  if (page.slug === "prima-vacacional-en-finiquito") {
    const overridden = PRIMA_VACACIONAL_FINIQUITO_RELATED.map((slug) => getPageBySlug(slug)).filter(
      (item): item is SitePage => Boolean(item),
    );
    return uniquePages(overridden).slice(0, limit);
  }

  const group = guideGroups.find((item) => item.slugs.includes(page.slug) || item.toolSlug === page.slug);
  const matchingToolPage = page.tool ? toolPages.find((item) => item.tool === page.tool && item.slug !== page.slug) : undefined;
  const groupedSlugs = group ? orderedRelatedSlugs(page.slug, group.toolSlug, group.slugs) : [];
  const groupedPages = groupedSlugs.map((slug) => getPageBySlug(slug)).filter((item): item is SitePage => Boolean(item));

  const fallbackPages = [...toolPages, ...articlePages].filter((item) => item.slug !== page.slug);
  const preferredPages = uniquePages([matchingToolPage, ...groupedPages].filter((item): item is SitePage => Boolean(item)));
  return [...preferredPages, ...fallbackPages.filter((item) => !preferredPages.some((preferred) => preferred.slug === item.slug))].slice(0, limit);
}

function orderedRelatedSlugs(currentSlug: string, toolSlug: string, slugs: string[]): string[] {
  const siblings = slugs.filter((slug) => slug !== currentSlug);
  const currentIndex = slugs.indexOf(currentSlug);
  if (currentSlug === toolSlug || currentIndex < 0) return [toolSlug, ...siblings].filter((slug) => slug !== currentSlug);

  const after = slugs.slice(currentIndex + 1);
  const before = slugs.slice(0, currentIndex);
  return [toolSlug, ...after, ...before].filter((slug) => slug !== currentSlug);
}

function uniquePages(items: SitePage[]): SitePage[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

function getArticleSections(slug: string): PageSection[] {
  const aguinaldoTool = pagePath("calculadora-aguinaldo");
  const daysGuide = pagePath("aguinaldo-por-dias-trabajados");
  const finiquitoTool = pagePath("calculadora-finiquito");
  const vacacionesTool = pagePath("calculadora-vacaciones");
  const sections: Record<string, PageSection[]> = {
  "liquidacion-por-despido-injustificado": [
    {
      title: "Finiquito no es lo mismo que liquidación",
      body:
        "El finiquito cubre prestaciones adeudadas. La liquidación por despido puede sumar indemnización constitucional, otros conceptos indemnizatorios y prima de antigüedad, dependiendo del caso.",
    },
    {
      title: "Conceptos que conviene separar",
      body:
        "Pide que el cálculo distinga salarios pendientes, aguinaldo, vacaciones, prima vacacional, tres meses de salario, 20 días por año y prima de antigüedad. Separarlos ayuda a detectar omisiones.",
    },
    {
      title: "Cuándo buscar apoyo",
      body:
        "Si la empresa alega una causa de despido, te pide firmar renuncia o no entrega desglose, conviene acudir a PROFEDET o al centro de conciliación correspondiente antes de cerrar el caso.",
    },
  ],
  "isr-finiquito-mexico": [
    {
      title: "Por qué mostramos importes brutos",
      body:
        "El tratamiento fiscal puede cambiar por concepto, monto, exenciones y forma de pago. Por eso el MVP muestra estimaciones brutas y no promete una retención exacta de ISR.",
    },
    {
      title: "Qué pedir en nómina",
      body:
        "Solicita un recibo o desglose que separe percepciones gravadas, exentas y retenciones. Ese documento es más confiable que un total único sin detalle.",
    },
    {
      title: "Uso recomendado",
      body:
        "Usa la calculadora para revisar si las prestaciones base están completas. Después valida impuestos con el recibo de nómina, contador o área de recursos humanos.",
    },
  ],
  "vacaciones-proporcionales-mexico": [
    {
      title: "Tabla vigente de vacaciones",
      body:
        "Desde la reforma de vacaciones dignas, el primer año inicia con 12 días. La tabla sube dos días por año hasta el quinto y después aumenta dos días por cada cinco años.",
    },
    {
      title: "Fórmula proporcional",
      body:
        "Vacaciones proporcionales = días de vacaciones que corresponden por antigüedad x días del ciclo trabajado / 365. Luego se multiplica por salario diario.",
    },
    {
      title: "Prima vacacional",
      body:
        "La prima vacacional mínima es 25% sobre el importe de vacaciones. Algunas empresas dan una prima mayor; si es tu caso, el pago real puede ser superior.",
    },
    {
      title: "Cómo estimarlo en la calculadora",
      body:
        "Esta página resume la fórmula proporcional y la prima vacacional mínima del 25%. Para estimar esos importes con la herramienta del sitio, usa la calculadora de vacaciones. Captura el salario diario bruto, la fecha de ingreso y la fecha de salida o cálculo. Como indica esa página, el resultado cubre las vacaciones proporcionales del ciclo de servicio actual; si tienes días de ciclos anteriores no pagados o no disfrutados, revísalos por separado con tus recibos y contrato.",
      html:
        `<p>Esta página resume la fórmula proporcional y la prima vacacional mínima del 25%. Para estimar esos importes con la herramienta del sitio, usa la <a href="${pagePath("calculadora-vacaciones")}">calculadora de vacaciones</a>. Captura el salario diario bruto, la fecha de ingreso y la fecha de salida o cálculo. Como indica esa página, el resultado cubre las vacaciones proporcionales del ciclo de servicio actual; si tienes días de ciclos anteriores no pagados o no disfrutados, revísalos por separado con tus recibos y contrato.</p>`,
    },
  ],
  "aguinaldo-proporcional-renuncia": [
    {
      title: "Derecho proporcional",
      body:
        "La LFT reconoce aguinaldo anual mínimo de 15 días y pago proporcional para quienes no completaron el año de servicios. Esto aplica aunque la relación termine antes de diciembre.",
    },
    {
      title: "Fórmula",
      body:
        "Aguinaldo proporcional = salario diario x 15 x días trabajados en el año / días del año. La calculadora de aguinaldo toma como inicio el mayor entre tu fecha de ingreso y el 1 de enero.",
      html:
        `<p>Aguinaldo proporcional = salario diario x 15 x días trabajados en el año / días del año. La <a href="${pagePath("calculadora-aguinaldo")}">calculadora de aguinaldo</a> toma como inicio el mayor entre tu fecha de ingreso y el 1 de enero.</p>`,
    },
    {
      title: "Errores comunes",
      body:
        "No uses meses completos si trabajaste solo parte del mes. Cuenta días efectivamente trabajados en el año y verifica si tu contrato ofrece más de 15 días.",
    },
    {
      title: "Calculadora y guía de renuncia",
      body:
        "Esta página resume la fórmula proporcional con el mínimo de 15 días y los errores frecuentes cuando la relación termina antes de diciembre. Para estimar esos 15 días con la herramienta del sitio, usa la calculadora de aguinaldo. Si te interesa cómo encaja el aguinaldo proporcional en el finiquito al renunciar, y cómo capturar las fechas en la calculadora, consulta aguinaldo si renuncio antes de diciembre.",
      html:
        `<p>Esta página resume la fórmula proporcional con el mínimo de 15 días y los errores frecuentes cuando la relación termina antes de diciembre. Para estimar esos 15 días con la herramienta del sitio, usa la <a href="${pagePath("calculadora-aguinaldo")}">calculadora de aguinaldo</a>.</p>
<p>Si te interesa cómo encaja el aguinaldo proporcional en el finiquito al renunciar, y cómo capturar las fechas en la calculadora, consulta <a href="${pagePath("aguinaldo-si-renuncio-antes-de-diciembre")}">aguinaldo si renuncio antes de diciembre</a>.</p>`,
    },
  ],
  "prima-vacacional-mexico": [
    {
      title: "Mínimo legal",
      body:
        "La prima vacacional mínima es 25% sobre los salarios que correspondan por vacaciones. Es un concepto separado del pago de los días de vacaciones.",
    },
    {
      title: "Ejemplo rápido",
      body:
        "Si tus vacaciones proporcionales equivalen a $4,000 MXN, la prima mínima sería $1,000 MXN. Con prestaciones superiores, el porcentaje puede ser mayor.",
    },
    {
      title: "Dónde aparece en el finiquito",
      body:
        "Normalmente debe aparecer junto a vacaciones proporcionales. Si el desglose solo muestra un total general, pide que separen vacaciones y prima vacacional.",
    },
  ],
  "salario-diario-integrado-ejemplo": [
    {
      title: "Qué integra el SDI estimado",
      body:
        "Este sitio calcula un factor básico con salario diario, aguinaldo mínimo, vacaciones y prima vacacional mínima. No incluye variables, bonos ni prestaciones superiores.",
    },
    {
      title: "Ejemplo",
      body:
        "Ejemplo ilustrativo con datos supuestos. Supongamos un salario diario bruto de $500 MXN, 1 año de antigüedad completo, fecha de ingreso del 15 de enero de 2025 y fecha de salida o cálculo del 15 de enero de 2026. Puedes introducir estos datos en la calculadora de salario diario integrado. Para estos supuestos, el cálculo usa un factor de integración de aproximadamente 1.049315. La operación es salario diario × factor de integración; la calculadora muestra un SDI estimado de $524.66 MXN, redondeado a centavos. El factor se presenta aquí de forma aproximada. Esta aproximación usa prestaciones mínimas y no incluye variables, bonos, comisiones ni prestaciones superiores. El resultado es una estimación educativa en importes brutos y no sustituye una revisión de nómina o una asesoría legal o fiscal.",
      html:
        `<p><strong>Ejemplo ilustrativo con datos supuestos.</strong> Supongamos un salario diario bruto de $500 MXN, 1 año de antigüedad completo, fecha de ingreso del 15 de enero de 2025 y fecha de salida o cálculo del 15 de enero de 2026. Puedes introducir estos datos en la <a href="${pagePath("calculadora-sueldo-diario-integrado")}">calculadora de salario diario integrado</a>.</p>
<p>Para estos supuestos, el cálculo usa un factor de integración de aproximadamente 1.049315. La operación es salario diario × factor de integración; la calculadora muestra un SDI estimado de $524.66 MXN, redondeado a centavos. El factor se presenta aquí de forma aproximada.</p>
<p>Esta aproximación usa prestaciones mínimas y no incluye variables, bonos, comisiones ni prestaciones superiores. El resultado es una estimación educativa en importes brutos y no sustituye una revisión de nómina o una asesoría legal o fiscal.</p>`,
    },
    {
      title: "Uso responsable",
      body:
        "Toma el resultado como referencia para conversar con nómina. Para efectos de seguridad social o auditoría, revisa el cálculo formal de la empresa.",
    },
  ],
  "diferencia-finiquito-liquidacion": [
    {
      title: "Finiquito",
      body:
        "El finiquito se enfoca en prestaciones ya generadas o proporcionales: salario pendiente, aguinaldo, vacaciones, prima vacacional y otros adeudos contractuales.",
    },
    {
      title: "Liquidación",
      body:
        "La liquidación aparece en escenarios como despido injustificado o separación con indemnización. Puede incluir tres meses, 20 días por año, prima de antigüedad y finiquito.",
    },
    {
      title: "Cómo leer una propuesta",
      body:
        "Si una empresa llama liquidación a todo el pago, pide desglose. El nombre del documento no basta: importan los conceptos incluidos y la causa de terminación.",
    },
  ],
  "como-calcular-finiquito-mexico": [
    {
      title: "Paso 1: separa los datos base",
      body:
        "Anota salario diario bruto, fecha de ingreso, fecha de salida, días trabajados no pagados y vacaciones ya disfrutadas. Sin esos datos, cualquier total será difícil de revisar.",
    },
    {
      title: "Paso 2: calcula conceptos proporcionales",
      body:
        "El finiquito normalmente suma salario pendiente, aguinaldo proporcional, vacaciones proporcionales y prima vacacional. Cada concepto debe aparecer separado para poder detectar diferencias.",
    },
    {
      title: "Paso 3: compara contra documentos",
      body:
        "Contrasta la estimación con recibos de nómina, contrato y políticas internas. Si hay prestaciones superiores, bonos o comisiones, pide que se expliquen en el desglose.",
    },
  ],
  "finiquito-con-salario-variable": [
    {
      title: "Identifica qué parte varía",
      body:
        "Comisiones, bonos, destajos o incentivos pueden hacer que el salario diario base no sea evidente. Reúne recibos recientes y revisa si la empresa usa promedios para prestaciones.",
    },
    {
      title: "No mezcles conceptos",
      body:
        "Un pago variable pendiente no es lo mismo que vacaciones o aguinaldo proporcional. Pide que cada rubro se muestre por separado en el finiquito.",
    },
    {
      title: "Cuándo usar una estimación conservadora",
      body:
        "Si no tienes todos los recibos, calcula primero con salario fijo y después agrega variables documentadas. Así evitas aceptar un total único sin entender qué incluye.",
    },
  ],
  "finiquito-menos-de-un-ano": [
    {
      title: "También hay proporcionales",
      body:
        "Aunque hayas trabajado menos de un año, pueden existir aguinaldo proporcional, vacaciones proporcionales, prima vacacional y salarios pendientes.",
    },
    {
      title: "Fechas exactas",
      body:
        "En relaciones cortas, unos días de diferencia pueden cambiar el resultado. Usa fecha real de ingreso y salida, no solo meses aproximados.",
    },
    {
      title: "Revisa pagos finales",
      body:
        "Confirma si el último periodo de nómina ya fue pagado. Si no lo fue, esos días deben distinguirse de las prestaciones proporcionales.",
    },
  ],
  "finiquito-un-ano-trabajado": [
    {
      title: "Conceptos comunes",
      body:
        "Con un año de servicio, normalmente revisas salario pendiente, aguinaldo proporcional del año en curso, vacaciones proporcionales y prima vacacional.",
    },
    {
      title: "Vacaciones del ciclo",
      body:
        "Si ya cumpliste el primer año, revisa si los 12 días fueron disfrutados, pagados o siguen pendientes. Eso puede cambiar el finiquito.",
    },
    {
      title: "Ejemplo de lectura",
      body:
        "Si el total parece bajo, pregunta cuántos días de vacaciones reconoce la empresa, qué salario diario usó y si el aguinaldo se calculó solo por el año actual.",
    },
  ],
  "renuncia-sin-preaviso-finiquito": [
    {
      title: "El preaviso no borra prestaciones",
      body:
        "Una renuncia sin preaviso no elimina automáticamente salarios pendientes ni prestaciones ya generadas. Aun así, conviene revisar contrato y políticas internas.",
    },
    {
      title: "Documenta la fecha de salida",
      body:
        "Guarda comunicación de renuncia, acuse o cualquier mensaje que confirme el último día trabajado. Esa fecha alimenta los cálculos proporcionales.",
    },
    {
      title: "Evita firmar sin desglose",
      body:
        "Si te presentan un monto único, pide que separen salario pendiente, aguinaldo, vacaciones y prima vacacional antes de firmar.",
    },
  ],
  "despido-y-firma-de-renuncia": [
    {
      title: "La causa importa",
      body:
        "No es lo mismo renunciar que ser despedido. La causa de terminación determina si solo se revisa finiquito o si también puede existir liquidación.",
    },
    {
      title: "No firmes bajo presión",
      body:
        "Si te piden firmar renuncia después de comunicarte una separación, lee con calma y pide copia. Firmar documentos incorrectos puede complicar una reclamación.",
    },
    {
      title: "Pide desglose y tiempo",
      body:
        "Solicita el detalle de conceptos y compara contra una estimación. Si hay dudas relevantes, busca orientación de PROFEDET o la autoridad correspondiente.",
    },
  ],
  "liquidacion-tres-meses-salario": [
    {
      title: "Qué representa",
      body:
        "Los tres meses suelen mencionarse como indemnización constitucional en escenarios de despido injustificado. Deben distinguirse de finiquito y prima de antigüedad.",
    },
    {
      title: "Base de salario",
      body:
        "La estimación depende del salario usado como base. Si tienes salario variable o prestaciones superiores, pide cómo se determinó el salario diario.",
    },
    {
      title: "Uso de la calculadora",
      body:
        "La calculadora de liquidación suma este concepto como parte de una estimación. No sustituye la revisión de la causa de separación ni de documentos firmados.",
    },
  ],
  "veinte-dias-por-ano-liquidacion": [
    {
      title: "Por qué se separa",
      body:
        "El concepto de 20 días por año no debe esconderse dentro de un total general. Separarlo ayuda a comparar la propuesta de la empresa con una estimación.",
    },
    {
      title: "Antigüedad proporcional",
      body:
        "Para estimar años de servicio, usa fechas reales de ingreso y salida. La calculadora aproxima la antigüedad con base diaria.",
    },
    {
      title: "No todos los casos son iguales",
      body:
        "La procedencia del concepto puede depender de la ruta legal o del acuerdo. Si hay conflicto, revisa tu caso con una autoridad o especialista.",
    },
  ],
  "prima-antiguedad-finiquito-liquidacion": [
    {
      title: "Regla general de estimación",
      body:
        "La prima de antigüedad suele estimarse con 12 días por año y un salario base con tope. La calculadora usa dos salarios mínimos diarios como referencia de tope.",
    },
    {
      title: "Cuándo aparece",
      body:
        "Puede aparecer en liquidaciones por despido y en algunos finiquitos, por ejemplo renuncia con 15 años o más de servicio, según orientación pública de PROFEDET.",
    },
    {
      title: "Qué revisar en el recibo",
      body:
        "Verifica salario usado, años reconocidos y tope aplicado. Si no aparece y crees que procede, pide explicación antes de firmar.",
    },
  ],
  "salario-pendiente-finiquito": [
    {
      title: "Qué son días pendientes",
      body:
        "Son días ya trabajados que todavía no se pagaron en nómina. No deben confundirse con vacaciones, aguinaldo ni indemnizaciones.",
    },
    {
      title: "Cómo contarlos",
      body:
        "Identifica el último periodo pagado y el último día trabajado. La diferencia puede capturarse como días pendientes en la calculadora.",
    },
    {
      title: "Pide soporte",
      body:
        "Si la empresa dice que ya pagó esos días, solicita recibo o comprobante. Un finiquito claro debe permitir rastrear cada periodo.",
    },
  ],
  "recibo-finiquito-que-debe-incluir": [
    {
      title: "Datos mínimos",
      body:
        "Revisa nombre, puesto, fecha de ingreso, fecha de salida, salario usado y causa de terminación. Los datos incorrectos pueden afectar el cálculo.",
    },
    {
      title: "Conceptos separados",
      body:
        "Busca salario pendiente, aguinaldo proporcional, vacaciones, prima vacacional y otros adeudos. Un total sin desglose es difícil de verificar.",
    },
    {
      title: "Antes de firmar",
      body:
        "Lee si el documento contiene renuncia, conformidad total o liberación de reclamaciones. Si no entiendes una cláusula, pide tiempo para revisarla.",
    },
  ],
  "finiquito-trabajador-confianza": [
    {
      title: "Prestaciones y variables",
      body:
        "Trabajadores de confianza pueden tener bonos, comisiones, auto, vales u otras prestaciones. No todas se capturan en una calculadora básica.",
    },
    {
      title: "Misma base de revisión",
      body:
        "Aun así, conviene separar salario pendiente, aguinaldo, vacaciones y prima vacacional. Después agrega conceptos contractuales adicionales.",
    },
    {
      title: "Documentos relevantes",
      body:
        "Ten a la mano contrato, anexos, políticas de bonos y recibos de nómina. Esos documentos ayudan a saber si hay prestaciones superiores.",
    },
  ],
  "vacaciones-no-disfrutadas-finiquito": [
    {
      title: "Días pendientes",
      body:
        "Si generaste vacaciones y no las disfrutaste, deben revisarse en el finiquito junto con la prima vacacional correspondiente.",
    },
    {
      title: "Ciclos anteriores",
      body:
        "La calculadora estima el ciclo actual. Si tienes vacaciones acumuladas de ciclos anteriores, agrégalas con soporte documental.",
    },
    {
      title: "Registro de vacaciones",
      body:
        "Pide el historial de días tomados y saldo pendiente. Las diferencias suelen venir de registros incompletos o aprobaciones informales.",
    },
  ],
  "aguinaldo-por-dias-trabajados": [
    {
      title: "Fórmula proporcional",
      body:
        "Aguinaldo proporcional = salario diario x días de aguinaldo x días trabajados en el año / días del año. El mínimo común es 15 días.",
    },
    {
      title: "Año calendario",
      body:
        "Cuenta los días trabajados dentro del año calendario. Si ingresaste antes del 1 de enero, para ese año se cuenta desde el 1 de enero.",
    },
    {
      title: "Cuándo cambia",
      body:
        "El resultado puede ser mayor si tu contrato ofrece más de 15 días de aguinaldo o si hay reglas internas superiores.",
    },
    {
      title: "Cómo estimarlo en la calculadora",
      body:
        "La fórmula de esta guía se puede correr en la calculadora de aguinaldo de Calculadoras Laborales MX. Captura el salario diario bruto, la fecha de ingreso y la fecha de salida o cálculo, y pulsa «Calcular estimación». Esa pantalla fija 15 días de aguinaldo: no tiene un campo para capturar 20, 30 u otra cifra, y el resultado es un importe bruto (no descuenta ISR). Si tu contrato o contrato colectivo otorga más de 15 días, toma el resultado y multiplícalo por (días de tu empresa ÷ 15), tal como se explica en esa misma página.",
      html:
        `<p>La fórmula de esta guía se puede correr en la <a href="${aguinaldoTool}">calculadora de aguinaldo</a> de Calculadoras Laborales MX. Captura el salario diario bruto, la fecha de ingreso y la fecha de salida o cálculo, y pulsa «Calcular estimación».</p>
<p>Esa pantalla fija 15 días de aguinaldo: no tiene un campo para capturar 20, 30 u otra cifra, y el resultado es un importe bruto (no descuenta ISR). Si tu contrato o contrato colectivo otorga más de 15 días, toma el resultado y multiplícalo por (días de tu empresa ÷ 15), tal como se explica en esa misma página.</p>`,
    },
  ],
  "checklist-antes-firmar-finiquito": [
    {
      title: "Documentos",
      body:
        "Reúne contrato, recibos de nómina, comprobantes de vacaciones, carta de renuncia o aviso de separación y cualquier comunicación relevante.",
    },
    {
      title: "Conceptos",
      body:
        "Confirma salario pendiente, aguinaldo proporcional, vacaciones, prima vacacional, prima de antigüedad cuando proceda y pagos variables documentados.",
    },
    {
      title: "Alertas",
      body:
        "Evita firmar recibos en blanco, fechas incorrectas o textos que no entiendes. Si el monto es relevante, pide desglose y tiempo para revisar.",
    },
  ],
  "finiquito-por-renuncia-mexico": [
    {
      title: "Conceptos base al renunciar",
      body:
        "Cuando renuncias, el finiquito normalmente se concentra en prestaciones ya generadas: salario pendiente, aguinaldo proporcional, vacaciones proporcionales y prima vacacional. La causa de salida no elimina esos conceptos si ya se devengaron.",
    },
    {
      title: "Datos para estimarlo",
      body:
        "Necesitas salario diario bruto, fecha de ingreso, último día trabajado, días de nómina pendientes y vacaciones ya tomadas. Con esos datos puedes usar la calculadora de finiquito y comparar contra el recibo que te entregue la empresa.",
    },
    {
      title: "Qué revisar antes de firmar",
      body:
        "Pide que el documento separe cada concepto. Si aparece una cantidad única, si las fechas no coinciden o si te piden firmar conformidad sin pago inmediato, conviene detenerse y pedir aclaración por escrito.",
    },
  ],
  "como-calcular-liquidacion-por-despido": [
    {
      title: "Primero identifica el escenario",
      body:
        "La liquidación se revisa cuando existe despido o separación con indemnización. No basta con saber el monto total: importa si la empresa reconoce despido, si ofrece convenio o si intenta presentarlo como renuncia.",
    },
    {
      title: "Separa indemnización y prestaciones",
      body:
        "Una estimación completa puede distinguir tres meses de salario, 20 días por año, prima de antigüedad y finiquito. Separar esos bloques ayuda a detectar si solo te están pagando prestaciones proporcionales.",
    },
    {
      title: "Usa fechas y salario documentados",
      body:
        "Captura fecha real de ingreso y salida, salario diario y prestaciones pendientes. Si el salario tiene comisiones o bonos, reúne recibos antes de aceptar una base diaria que parezca menor.",
    },
  ],
  "cuanto-me-toca-de-finiquito": [
    {
      title: "La respuesta depende de tus datos",
      body:
        "No existe una cantidad universal de finiquito. Dos personas con el mismo salario pueden recibir montos distintos por fechas de ingreso, vacaciones tomadas, días pendientes o prestaciones superiores.",
    },
    {
      title: "Calcula por partes",
      body:
        "Empieza con salario pendiente, después aguinaldo proporcional, vacaciones proporcionales y prima vacacional. Ver cada parte evita que un total aproximado o una regla de meses o quincenas te confunda.",
    },
    {
      title: "Compara con la oferta",
      body:
        "Si la empresa ya te dio un monto, pide desglose y revisa qué salario diario usó. Una diferencia pequeña puede venir de redondeos; una diferencia grande suele requerir revisar fechas, prestaciones o conceptos omitidos.",
    },
  ],
  "finiquito-si-trabaje-6-meses": [
    {
      title: "Seis meses generan proporcionales",
      body:
        "Trabajar seis meses puede generar aguinaldo proporcional, vacaciones proporcionales, prima vacacional y salario pendiente. No necesitas cumplir un año completo para revisar esos conceptos proporcionales.",
    },
    {
      title: "Ejemplo de lectura",
      body:
        "Si trabajaste de enero a junio, el aguinaldo proporcional se estima con los días trabajados dentro del año. Las vacaciones se estiman con base en la parte trabajada del ciclo de servicio y la tabla vigente.",
    },
    {
      title: "Errores frecuentes",
      body:
        "No calcules con seis meses exactos si las fechas reales son distintas. En relaciones cortas, unos días cambian el resultado, sobre todo cuando también hay días pendientes de nómina.",
    },
  ],
  "aguinaldo-si-renuncio-antes-de-diciembre": [
    {
      title: "El aguinaldo puede ser proporcional",
      body:
        "Si la relación termina antes de diciembre, el aguinaldo se revisa de forma proporcional por los días trabajados en el año. La LFT reconoce el derecho proporcional para quien no cumple el año completo.",
    },
    {
      title: "Fórmula práctica",
      body:
        "Usa salario diario x días de aguinaldo x días trabajados en el año / días del año. Si tu contrato ofrece más de 15 días, sustituye ese dato en la estimación.",
    },
    {
      title: "Cómo estimarlo en la calculadora",
      body:
        "Si sales antes del pago anual, puedes estimar la parte proporcional con la calculadora de aguinaldo de Calculadoras Laborales MX. Captura el salario diario bruto y, en «Fecha de salida o cálculo», el día en que termina la relación laboral; luego pulsa «Calcular estimación». La herramienta aplica 15 días y muestra un bruto, sin descontar ISR. Si tu contrato ofrece más de 15 días, toma ese resultado y multiplícalo por (días de tu empresa ÷ 15). El detalle de la fórmula por días del año está en aguinaldo por días trabajados.",
      html:
        `<p>Si sales antes del pago anual, puedes estimar la parte proporcional con la <a href="${aguinaldoTool}">calculadora de aguinaldo</a> de Calculadoras Laborales MX. Captura el salario diario bruto y, en «Fecha de salida o cálculo», el día en que termina la relación laboral; luego pulsa «Calcular estimación».</p>
<p>La herramienta aplica 15 días y muestra un bruto, sin descontar ISR. Si tu contrato ofrece más de 15 días, toma ese resultado y multiplícalo por (días de tu empresa ÷ 15). El detalle de la fórmula por días del año está en <a href="${daysGuide}">aguinaldo por días trabajados</a>.</p>`,
    },
    {
      title: "Dónde aparece",
      body:
        "En una renuncia, el aguinaldo proporcional suele formar parte del finiquito. Pide que aparezca separado del salario pendiente y de vacaciones para poder verificarlo. Para estimar el finiquito en conjunto, puedes usar la calculadora de finiquito.",
      html:
        `<p>En una renuncia, el aguinaldo proporcional suele formar parte del finiquito. Pide que aparezca separado del salario pendiente y de vacaciones para poder verificarlo. Para estimar el finiquito en conjunto, puedes usar la <a href="${finiquitoTool}">calculadora de finiquito</a>.</p>`,
    },
  ],
  "vacaciones-si-renuncio": [
    {
      title: "Vacaciones proporcionales",
      body:
        "Al renunciar, revisa si generaste días de vacaciones durante el ciclo actual. Esos días pueden pagarse proporcionalmente junto con la prima vacacional si no fueron disfrutados.",
    },
    {
      title: "Vacaciones ya tomadas",
      body:
        "Si ya disfrutaste vacaciones, la empresa puede descontarlas del saldo pendiente del ciclo. Por eso conviene pedir historial de vacaciones autorizadas y saldo reconocido.",
    },
    {
      title: "Ciclos anteriores",
      body:
        "Para estimar los importes proporcionales de vacaciones y prima vacacional del ciclo de servicio actual, usa la Calculadora de vacaciones proporcionales con tu salario diario bruto, fecha de ingreso y fecha de salida o cálculo. La herramienta no descuenta las vacaciones ya tomadas ni suma saldos de años anteriores. Revisa esos días por separado con recibos, solicitudes aprobadas o constancias internas.",
      html:
        `<p>Para estimar los importes proporcionales de vacaciones y prima vacacional del ciclo de servicio actual, usa la <a href="${vacacionesTool}">Calculadora de vacaciones proporcionales</a> con tu salario diario bruto, fecha de ingreso y fecha de salida o cálculo. La herramienta no descuenta las vacaciones ya tomadas ni suma saldos de años anteriores. Revisa esos días por separado con recibos, solicitudes aprobadas o constancias internas.</p>`,
    },
  ],
  "me-pueden-obligar-a-firmar-renuncia": [
    {
      title: "Firma solo si entiendes el documento",
      body:
        "Una renuncia debe reflejar una decisión voluntaria. Si te presionan, te niegan copia o te piden firmar documentos en blanco, son señales de alerta que conviene documentar.",
    },
    {
      title: "Diferencia frente al despido",
      body:
        "Firmar renuncia puede cambiar la forma en que se interpreta la terminación. Por eso es importante distinguir si realmente renunciaste o si la empresa comunicó un despido.",
    },
    {
      title: "Antes de aceptar",
      body:
        "Pide tiempo para leer, solicita desglose del pago y conserva mensajes o correos sobre la separación. Si hay presión o monto relevante, busca orientación antes de firmar.",
    },
  ],
  "que-pasa-si-no-me-pagan-finiquito": [
    {
      title: "Documenta primero",
      body:
        "Guarda contrato, recibos, fecha de salida, mensajes con la empresa y cualquier promesa de pago. Sin documentos, es más difícil explicar qué conceptos están pendientes.",
    },
    {
      title: "Pide desglose por escrito",
      body:
        "Solicita que la empresa indique salario pendiente, aguinaldo, vacaciones, prima vacacional y fecha estimada de pago. Un mensaje escrito ayuda a ordenar el reclamo.",
    },
    {
      title: "Busca orientación si no hay respuesta",
      body:
        "Si la empresa no responde o el monto no coincide, considera contactar a PROFEDET o la autoridad de conciliación correspondiente. La calculadora sirve para preparar una referencia numérica, no para sustituir el trámite.",
    },
  ],
  "prima-vacacional-en-finiquito": [
    {
      title: "Qué es dentro del finiquito",
      body:
        "La prima vacacional es un pago adicional sobre vacaciones. En un finiquito suele aparecer junto a vacaciones proporcionales o vacaciones pendientes no disfrutadas.",
    },
    {
      title: "Cálculo mínimo",
      body:
        "La prima mínima se estima como 25% del importe de vacaciones. Si tus vacaciones proporcionales equivalen a $2,000 MXN, la prima mínima sería $500 MXN.",
    },
    {
      title: "Cuándo puede ser mayor",
      body:
        "Algunas empresas otorgan una prima superior al mínimo legal. Revisa contrato, recibos anteriores o política interna antes de aceptar que se use solo 25%.",
    },
  ],
  "liquidacion-con-salario-minimo": [
    {
      title: "Usa el salario diario correcto",
      body:
        "Si ganas salario mínimo, confirma si tu salario diario corresponde al mínimo general o a una zona/frontera aplicable. También revisa si recibes prestaciones o pagos variables adicionales.",
    },
    {
      title: "Prima de antigüedad y topes",
      body:
        "La prima de antigüedad se estima con 12 días por año y puede usar un salario topado. Cuando el salario está cerca del mínimo, el tope puede no modificar la base, pero debe revisarse de todos modos.",
    },
    {
      title: "No ignores el finiquito",
      body:
        "Aunque la liquidación incluya indemnización, también deben revisarse salarios pendientes, aguinaldo, vacaciones y prima vacacional. Esos conceptos forman parte del total que conviene comparar.",
    },
  ],
  };

  return (
    sections[slug] ?? [
      {
        title: "Resumen rápido",
        body:
          "Esta guía explica el tema con enfoque práctico para trabajadores en México. Usa las calculadoras relacionadas para obtener una estimación numérica.",
      },
      {
        title: "Puntos que debes revisar",
        body:
          "Confirma salario diario, fecha de ingreso, fecha de salida, días pendientes de pago, prestaciones pactadas y si existen conceptos variables como comisiones o bonos.",
      },
      {
        title: "Siguiente paso",
        body:
          "Guarda tus recibos, contrato y comunicaciones relevantes. Si hay conflicto o dudas importantes, consulta a una autoridad laboral o a un especialista.",
      },
    ]
  );
}

function getLegalSections(slug: string): PageSection[] {
  const metodologiaLink = `<a href="${pagePath("metodologia")}">Metodología de cálculo</a>`;
  const privacyLink = `<a href="${pagePath("privacy-policy")}">Política de privacidad</a>`;
  const aboutLink = `<a href="${pagePath("about")}">Acerca de Calculadoras Laborales MX</a>`;
  const emailLink = `<a href="mailto:service@herramientaslaborales.com">service@herramientaslaborales.com</a>`;
  const sections: Record<string, PageSection[]> = {
  about: [
    {
      title: "Qué hacemos",
      body:
        "Ayudamos a trabajadores a entender, concepto por concepto, qué partidas suelen integrar un pago al terminar una relación laboral, antes de revisar o firmar cualquier recibo o convenio. Cada calculadora muestra el desglose por concepto y explica la fórmula aplicada, para que puedas cotejar línea por línea el documento que te entregue la empresa.",
    },
    {
      title: "Cómo trabajamos",
      body:
        "Las calculadoras usan las reglas generales de la Ley Federal del Trabajo (publicada por la Cámara de Diputados), la orientación pública de PROFEDET y los salarios mínimos publicados por CONASAMI cuando se requiere un tope de referencia.",
      html: `<ul>
  <li>Las calculadoras usan las reglas generales de la Ley Federal del Trabajo (publicada por la Cámara de Diputados), la orientación pública de PROFEDET y los salarios mínimos publicados por CONASAMI cuando se requiere un tope de referencia.</li>
  <li>La página de ${metodologiaLink} documenta las fórmulas, las fuentes consultadas y las limitaciones de cada herramienta, incluida la fecha de la última revisión técnica.</li>
  <li>Cuando cambian reglas relevantes (por ejemplo, los salarios mínimos de cada año), actualizamos las herramientas y la fecha de actualización de las páginas revisadas.</li>
  <li>Los datos que capturas en las calculadoras se procesan en tu navegador y no se almacenan.</li>
</ul>`,
    },
    {
      title: "Qué no hacemos",
      body:
        "No damos asesoría legal personalizada, no representamos a trabajadores ni a empresas, y nuestras estimaciones no sustituyen la revisión de una autoridad laboral, un abogado, un contador o el área de nómina de tu empresa. Si existe un conflicto, un monto relevante o presión para firmar, busca apoyo de PROFEDET o de la autoridad de conciliación correspondiente.",
    },
    {
      title: "Contacto",
      body:
        "Para correcciones editoriales, dudas sobre el funcionamiento del sitio o consultas de privacidad, escríbenos a service@herramientaslaborales.com. Consulta también nuestra Política de privacidad y la Metodología de cálculo.",
      html: `<p>Para correcciones editoriales, dudas sobre el funcionamiento del sitio o consultas de privacidad, escríbenos a ${emailLink}. Consulta también nuestra ${privacyLink} y la ${metodologiaLink}.</p>`,
    },
  ],
  contact: [
    {
      title: "Para qué puedes escribirnos",
      body:
        "Correcciones editoriales, funcionamiento del sitio y preguntas sobre privacidad, cookies o publicidad.",
      html: `<ul>
  <li>Correcciones editoriales: si detectas un error en una fórmula, un ejemplo o una guía, indícanos la página (URL) y el concepto afectado.</li>
  <li>Funcionamiento del sitio: problemas para cargar una calculadora o ver un resultado.</li>
  <li>Privacidad: preguntas sobre esta ${privacyLink} o sobre cookies y publicidad.</li>
</ul>`,
    },
    {
      title: "Lo que no podemos hacer por correo",
      body:
        "No ofrecemos asesoría legal personalizada ni revisamos casos individuales. Para orientación gratuita sobre tu situación laboral, acude a PROFEDET o a la autoridad de conciliación de tu entidad. Tampoco compartas por correo documentos sensibles (identificaciones, recibos de nómina completos o datos bancarios); no los necesitamos para responder consultas sobre el sitio.",
      html: `<p>No ofrecemos asesoría legal personalizada ni revisamos casos individuales. Para orientación gratuita sobre tu situación laboral, acude a PROFEDET o a la autoridad de conciliación de tu entidad. Tampoco compartas por correo documentos sensibles (identificaciones, recibos de nómina completos o datos bancarios); no los necesitamos para responder consultas sobre el sitio.</p>
<p>Respondemos los mensajes relacionados con el sitio en la medida de lo posible. Consulta también ${aboutLink} y nuestra ${privacyLink}.</p>`,
    },
  ],
  "privacy-policy": [
    {
      title: "Datos de las calculadoras",
      body:
        "Los datos que escribes en las calculadoras (salario, fechas, días pendientes y resultados) se procesan únicamente en tu navegador. No se envían a un servidor propio, no se almacenan y no se comparten con terceros. Al cerrar o recargar la página, esos datos desaparecen.",
    },
    {
      title: "Analítica",
      body:
        "El sitio puede usar herramientas de medición como Google Analytics o servicios similares para entender el tráfico agregado: páginas visitadas, tipo de dispositivo, país aproximado y rendimiento técnico. Estas herramientas pueden usar cookies o identificadores similares. Nunca enviamos a estas herramientas los datos que capturas en las calculadoras.",
    },
    {
      title: "Publicidad y cookies de terceros",
      body:
        "Este sitio muestra o puede mostrar anuncios de Google AdSense y de otros proveedores de publicidad. Puedes inhabilitar la publicidad personalizada en la Configuración de anuncios de Google (https://adssettings.google.com) o en www.aboutads.info.",
      html: `<p>Este sitio muestra o puede mostrar anuncios de Google AdSense y de otros proveedores de publicidad.</p>
<ul>
  <li>Proveedores externos, incluido Google, utilizan cookies para mostrar anuncios basados en tus visitas anteriores a este sitio web o a otros sitios web.</li>
  <li>El uso de cookies publicitarias por parte de Google permite que Google y sus socios muestren anuncios basados en tu visita a este sitio y/o a otros sitios de Internet.</li>
  <li>Terceros, incluido Google, pueden colocar y leer cookies en tu navegador, o usar balizas web (web beacons) e identificadores similares, como resultado de la publicación de anuncios en este sitio.</li>
  <li>Puedes inhabilitar la publicidad personalizada visitando la Configuración de anuncios de Google (<a href="https://adssettings.google.com" target="_blank" rel="noreferrer">https://adssettings.google.com</a>). También puedes inhabilitar el uso de cookies de algunos proveedores externos para publicidad personalizada visitando <a href="https://www.aboutads.info" target="_blank" rel="noreferrer">www.aboutads.info</a>.</li>
  <li>Si en el futuro se integran otras redes publicitarias además de Google AdSense, esta política se actualizará para identificarlas y enlazar a sus sitios, donde podrás administrar tus preferencias.</li>
</ul>
<p>Además de las cookies publicitarias y de analítica, puedes bloquear o borrar las cookies en cualquier momento desde la configuración de tu navegador. Bloquearlas no impide usar las calculadoras.</p>`,
    },
    {
      title: "Datos de contacto",
      body:
        "Si nos escribes por correo electrónico, usaremos tu dirección y el contenido de tu mensaje solo para responder tu consulta. No compartiremos datos personales con terceros salvo obligación legal. Puedes escribir a service@herramientaslaborales.com para consultas sobre privacidad, correcciones editoriales o el funcionamiento del sitio.",
      html: `<p>Si nos escribes por correo electrónico, usaremos tu dirección y el contenido de tu mensaje solo para responder tu consulta. No compartiremos datos personales con terceros salvo obligación legal. Puedes escribir a ${emailLink} para consultas sobre privacidad, correcciones editoriales o el funcionamiento del sitio.</p>`,
    },
    {
      title: "Enlaces externos",
      body:
        "Las guías enlazan a fuentes oficiales (por ejemplo, Ley Federal del Trabajo, PROFEDET y CONASAMI). No somos responsables de las políticas de privacidad de esos sitios externos.",
    },
    {
      title: "Cambios a esta política",
      body:
        "Si esta política cambia, publicaremos la versión actualizada en esta misma página con su fecha de actualización.",
    },
  ],
  terms: [
    {
      title: "Uso permitido",
      body:
        "Puedes usar las herramientas para fines informativos, educativos y de comparación personal. No debes presentar los resultados como dictamen legal, fiscal o contable.",
    },
    {
      title: "Exactitud",
      body:
        "Trabajamos para mantener fórmulas y contenido actualizados, pero pueden existir errores, cambios legales o situaciones particulares que modifiquen el resultado.",
    },
    {
      title: "Responsabilidad",
      body:
        "El usuario decide cómo usar la información. Antes de firmar un convenio, renuncia, finiquito o liquidación, revisa documentos y busca asesoría si el monto es relevante.",
    },
  ],
  disclaimer: [
    {
      title: "Estimaciones, no asesoría",
      body:
        "Las calculadoras muestran aproximaciones basadas en datos que ingresas y reglas generales. No constituyen asesoría legal, fiscal, contable ni laboral personalizada.",
    },
    {
      title: "Conceptos no incluidos",
      body:
        "La versión actual no calcula ISR exacto, salarios caídos, intereses, multas, comisiones variables, bonos, PTU, horas extra ni prestaciones superiores salvo que se indiquen expresamente.",
    },
    {
      title: "Verificación final",
      body:
        "Usa el resultado para pedir un desglose y detectar diferencias. La verificación final debe hacerse con documentos del caso y, si corresponde, con una autoridad o especialista.",
    },
  ],
  metodologia: [
    {
      title: "Base de cálculo",
      body:
        "Las herramientas usan datos capturados por el usuario y reglas generales aplicables en México. Priorizamos conceptos verificables: salario pendiente, aguinaldo proporcional, vacaciones, prima vacacional, indemnización y prima de antigüedad cuando corresponde.",
    },
    {
      title: "Fuentes consultadas",
      body:
        "El contenido se apoya en la Ley Federal del Trabajo publicada por la Cámara de Diputados, orientación pública de PROFEDET y salarios mínimos publicados por CONASAMI cuando se requiere un tope de referencia.",
    },
    {
      title: "Qué no calculamos",
      body:
        "No calculamos ISR exacto, salarios caídos, intereses, multas, PTU, horas extra, comisiones variables no documentadas, prestaciones superiores ni efectos de convenios o resoluciones laborales.",
    },
    {
      title: "Uso recomendado",
      body:
        "Usa los resultados como una primera estimación para pedir desglose y revisar documentos. Si existe conflicto, monto relevante o presión para firmar, busca apoyo de PROFEDET, autoridad laboral o especialista.",
    },
    {
      title: "Revisión técnica del 17 de noviembre de 2026",
      body:
        "Esta nota describe el código que hoy ejecutan las calculadoras. No es una revisión legal ni de cumplimiento, y estos valores no son un estándar legal de todo el sitio. Hay que separar el valor que adopta el código, el texto del artículo cuando sí lo leímos, y el hecho de que esta lectura es solo técnica. El 17 de noviembre de 2026 abrimos el PDF de la Ley Federal del Trabajo en https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf. Respondió HTTP 200. La portada dice «Última reforma publicada 14-05-2026». Los artículos 76 y 80 están en la página 24; los artículos 84 y 87, en la página 25.",
      html:
        `<p>Esta nota describe el código que hoy ejecutan las calculadoras. No es una revisión legal ni de cumplimiento, y estos valores no son un estándar legal de todo el sitio. Hay que separar el valor que adopta el código, el texto del artículo cuando sí lo leímos, y el hecho de que esta lectura es solo técnica. El 17 de noviembre de 2026 abrimos el PDF de la Ley Federal del Trabajo en <a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf" target="_blank" rel="noreferrer">https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf</a>. Respondió HTTP 200. La portada dice «Última reforma publicada 14-05-2026». Los artículos 76 y 80 están en la página 24; los artículos 84 y 87, en la página 25.</p>`,
    },
    {
      title: "Valores que usa el código",
      body:
        "Quince días. El artículo 87, página 25, dice que el aguinaldo anual equivale a quince días de salario, por lo menos, y que debe pagarse antes del 20 de diciembre. También dice que quien no cumplió el año tiene la parte proporcional conforme al tiempo trabajado. El código adopta ese mínimo de 15 en AGUINALDO_DAYS, dentro de labor.ts. No leímos contratos ni prestaciones superiores. Veinticinco por ciento. El artículo 80, página 24, dice que la prima no será menor de veinticinco por ciento sobre los salarios que correspondan durante el periodo de vacaciones. El código usa 0.25 y lo aplica al importe de vacaciones que él mismo calculó. No dictaminamos si «salarios» incluye otros conceptos. Divisores, convención de labor.ts. Ni el artículo 76 ni el 87 escriben 365. calculateVacations divide la proporción entre 365, y calculateIntegratedDailySalary también divide 15 y la parte de prima entre 365. calculateAguinaldo no usa un 365 fijo: divide entre los días inclusivos del año civil de la fecha de salida, 365 o 366 según ese año, contados desde el 1 de enero o desde el ingreso si fue después. Esa cuenta es del código. El artículo 87 no es la fuente del denominador; solo respalda aquí los quince días mínimos y el derecho a la parte proporcional. El código no resta faltas. Vacaciones y años completos. El artículo 76, página 24, con la reforma que el PDF fecha el 27 de diciembre de 2022, dice que quien tenga más de un año de servicios tiene vacaciones pagadas no inferiores a doce días laborables, que aumentan en dos días hasta llegar a veinte por cada año subsecuente, y que a partir del sexto año aumentan en dos días por cada cinco de servicios. No publica la sucesión 12, 14, 16, 18, 20. Esa sucesión la produce vacationDaysForYears: 1 año completo devuelve 12; 2, 14; 3, 16; 4, 18; 5, 20; desde 6 suma dos días por cada bloque de cinco años por encima de 5. fullYearsWorked cuenta un año completo cuando la fecha de salida no es anterior al aniversario; en el aniversario exacto el año sí cuenta. Si todavía no hay un año completo, calculateVacations usa de todos modos la fila de 12 y después divide entre 365, que es convención del código. El artículo 79 reconoce una remuneración proporcionada si la relación termina antes de cumplir el año, y no ordena ese divisor. El artículo 77, sobre servicios discontinuos y de temporada, no tiene una rama en el código. Esta sucesión es la lectura del programa, no un dictamen del escalón de cada caso. Salario mínimo, solo en liquidación. Finiquito, aguinaldo, vacaciones y SDI no leen esas constantes. Solo calculateLiquidation usa un tope para la prima de antigüedad: el menor entre el salario diario y el doble del valor capturado en «Salario mínimo diario usado para tope». El valor se selecciona automáticamente según la fecha de salida y la zona elegida en el formulario: para 2026 usa GENERAL_MINIMUM_WAGE_2026 (315.04) o BORDER_MINIMUM_WAGE_2026 (440.87 en ZLFN); a partir del 1 de enero de 2027 usa GENERAL_MINIMUM_WAGE_2027 (348.12) o BORDER_MINIMUM_WAGE_2027 (462.91 en ZLFN), conservando la edición manual si la persona modifica el campo. El 17 de noviembre de 2026 la página https://www.gob.mx/conasami/articulos/incremento-a-los-salarios-minimos-para-2026?idiom=es respondió HTTP 200 y dice que, a partir del 1 de enero de 2026, el mínimo general pasa a 315.04 pesos diarios y el de la Zona Libre de la Frontera Norte a 440.87. No abrimos el Diario Oficial de la Federación, así que no confirmamos el acto publicado ni la zona de una persona. Esos importes no son un estándar legal de todo el sitio.",
      html:
        `<p>Quince días. El artículo 87, página 25, dice que el aguinaldo anual equivale a quince días de salario, por lo menos, y que debe pagarse antes del 20 de diciembre. También dice que quien no cumplió el año tiene la parte proporcional conforme al tiempo trabajado. El código adopta ese mínimo de 15 en AGUINALDO_DAYS, dentro de labor.ts. No leímos contratos ni prestaciones superiores. Veinticinco por ciento. El artículo 80, página 24, dice que la prima no será menor de veinticinco por ciento sobre los salarios que correspondan durante el periodo de vacaciones. El código usa 0.25 y lo aplica al importe de vacaciones que él mismo calculó. No dictaminamos si «salarios» incluye otros conceptos. Divisores, convención de labor.ts. Ni el artículo 76 ni el 87 escriben 365. calculateVacations divide la proporción entre 365, y calculateIntegratedDailySalary también divide 15 y la parte de prima entre 365. calculateAguinaldo no usa un 365 fijo: divide entre los días inclusivos del año civil de la fecha de salida, 365 o 366 según ese año, contados desde el 1 de enero o desde el ingreso si fue después. Esa cuenta es del código. El artículo 87 no es la fuente del denominador; solo respalda aquí los quince días mínimos y el derecho a la parte proporcional. El código no resta faltas. Vacaciones y años completos. El artículo 76, página 24, con la reforma que el PDF fecha el 27 de diciembre de 2022, dice que quien tenga más de un año de servicios tiene vacaciones pagadas no inferiores a doce días laborables, que aumentan en dos días hasta llegar a veinte por cada año subsecuente, y que a partir del sexto año aumentan en dos días por cada cinco de servicios. No publica la sucesión 12, 14, 16, 18, 20. Esa sucesión la produce vacationDaysForYears: 1 año completo devuelve 12; 2, 14; 3, 16; 4, 18; 5, 20; desde 6 suma dos días por cada bloque de cinco años por encima de 5. fullYearsWorked cuenta un año completo cuando la fecha de salida no es anterior al aniversario; en el aniversario exacto el año sí cuenta. Si todavía no hay un año completo, calculateVacations usa de todos modos la fila de 12 y después divide entre 365, que es convención del código. El artículo 79 reconoce una remuneración proporcionada si la relación termina antes de cumplir el año, y no ordena ese divisor. El artículo 77, sobre servicios discontinuos y de temporada, no tiene una rama en el código. Esta sucesión es la lectura del programa, no un dictamen del escalón de cada caso. Salario mínimo, solo en liquidación. Finiquito, aguinaldo, vacaciones y SDI no leen esas constantes. Solo calculateLiquidation usa un tope para la prima de antigüedad: el menor entre el salario diario y el doble del valor capturado en «Salario mínimo diario usado para tope». El valor se selecciona automáticamente según la fecha de salida y la zona elegida en el formulario: para 2026 usa GENERAL_MINIMUM_WAGE_2026 (315.04) o BORDER_MINIMUM_WAGE_2026 (440.87 en ZLFN); a partir del 1 de enero de 2027 usa GENERAL_MINIMUM_WAGE_2027 (348.12) o BORDER_MINIMUM_WAGE_2027 (462.91 en ZLFN), conservando la edición manual si la persona modifica el campo. El 17 de noviembre de 2026 la página <a href="https://www.gob.mx/conasami/articulos/incremento-a-los-salarios-minimos-para-2026?idiom=es" target="_blank" rel="noreferrer">https://www.gob.mx/conasami/articulos/incremento-a-los-salarios-minimos-para-2026?idiom=es</a> respondió HTTP 200 y dice que, a partir del 1 de enero de 2026, el mínimo general pasa a 315.04 pesos diarios y el de la Zona Libre de la Frontera Norte a 440.87. No abrimos el Diario Oficial de la Federación, así que no confirmamos el acto publicado ni la zona de una persona. Esos importes no son un estándar legal de todo el sitio.</p>`,
    },
    {
      title: "Cómo rehacer el SDI",
      body:
        "calculateIntegratedDailySalary, en labor.ts, recibe el salario diario y los años completos. No recibe las fechas. El factor interno es 1 + 15/365 + (días de vacaciones de esos años × 0.25) / 365. Esos 365 son convención del código. El artículo 84, página 25, dice que el salario se integra con la cuota diaria, gratificaciones, primas y otras prestaciones; no escribe este factor ni el 365. Con salario 500 y 1 año, la función devuelve 524.6575342465753. formatMxn, en site.ts, usa pesos mexicanos y un máximo de 2 decimales, y muestra $524.66. El número 1.049315 es una aproximación de 1.0493150684931507. No es un valor exacto sin redondear. Multiplicar 500 por 1.049315 no reproduce el producto interno. El importe de pantalla es ese producto ya pasado por formatMxn. En el formulario, «Años de antigüedad completos» nace en 1. Editar las fechas no lo cambia, y «Calcular estimación» vuelve a leer solo ese campo. Para rehacer el ejemplo hay que capturar 500 y 1. calculateFiniquito suma salarios pendientes, aguinaldo proporcional y vacaciones con prima. No resta ISR, así que el total es bruto. Esta nota no leyó la Ley del ISR: la falta de ISR es un límite del código, no una lectura de esa ley.",
    },
  ],
  "politica-editorial": [
    {
      title: "Objetivo editorial",
      body:
        "Publicamos calculadoras y guías prácticas para que trabajadores en México entiendan conceptos laborales frecuentes antes de revisar un pago o documento.",
    },
    {
      title: "Criterios de publicación",
      body:
        "Priorizamos temas con utilidad práctica, búsquedas claras, fórmulas verificables y fuentes públicas. Evitamos presentar estimaciones como asesorías personalizadas o dictamen legal.",
    },
    {
      title: "Actualizaciones",
      body:
        "Revisamos contenido cuando cambian reglas relevantes, salarios mínimos, criterios oficiales o cuando detectamos errores. Cada página muestra una fecha general de actualización del sitio.",
    },
    {
      title: "Correcciones",
      body:
        "Si detectas un error, escribe a service@herramientaslaborales.com con la página, el dato observado y una fuente que permita verificarlo. Revisaremos correcciones dando prioridad a errores de fórmula, fuente o interpretación.",
    },
  ],
  };

  return (
    sections[slug] ?? [
      {
        title: "Alcance",
        body:
          "Este sitio ofrece información general y cálculos estimados para fines educativos. No presta servicios legales, fiscales, contables ni de representación.",
      },
      {
        title: "Actualizaciones",
        body:
          "Trabajamos para mantener el contenido claro y actualizado. Si detectas un error, puedes reportarlo desde la página de contacto.",
      },
    ]
  );
}

function article(slug: string, h1: string, summary: string, tool?: ToolKind): SitePage {
  const override = getArticleOverride(slug);
  const wasUpdated = UPDATED_SLUGS.has(slug);
  return {
    slug,
    kind: "article",
    tool,
    title: `${h1} | Calculadoras Laborales MX`,
    description: summary,
    h1,
    intro: summary,
    quickAnswer: override.quickAnswer,
    sections: getArticleSections(slug),
    faqs: override.faqs ?? commonFaq,
    sources: officialSources,
    ...(wasUpdated ? { updatedDate: RELEASE_UPDATED_DATE, updatedIso: RELEASE_UPDATED_ISO } : {}),
  };
}

function getArticleOverride(slug: string): Partial<Pick<SitePage, "quickAnswer" | "faqs">> {
  switch (slug) {
    case "finiquito-por-renuncia-mexico":
      return {
        quickAnswer:
          "Si renuncias en México, normalmente revisas salario pendiente, aguinaldo proporcional, vacaciones proporcionales y prima vacacional. La renuncia no elimina prestaciones ya generadas; pide desglose antes de firmar.",
        faqs: [
          {
            question: "¿Tengo derecho a finiquito si renuncio?",
            answer:
              "Si ya generaste salario pendiente, aguinaldo proporcional, vacaciones proporcionales o prima vacacional, esos conceptos pueden formar parte del finiquito aunque la salida sea por renuncia voluntaria.",
          },
          {
            question: "¿Qué pasa si renuncio y no me pagan finiquito?",
            answer:
              "Guarda recibos, contrato, fecha de salida y mensajes con la empresa. Pide un desglose por escrito y compara la respuesta contra una estimación por conceptos antes de aceptar un total cerrado.",
          },
          {
            question: "¿La renuncia voluntaria incluye liquidación?",
            answer:
              "Normalmente la renuncia voluntaria se revisa como finiquito, no como liquidación con indemnización. Si hubo presión, despido o acuerdo especial, conviene revisar el caso antes de firmar.",
          },
          ...commonFaq,
        ],
      };
    case "me-pueden-obligar-a-firmar-renuncia":
      return {
        quickAnswer:
          "No deberías firmar una renuncia si no refleja una decisión voluntaria o si no entiendes el documento. Documenta presiones, pide copia y revisa el pago ofrecido antes de firmar.",
        faqs: [
          {
            question: "¿Qué hago si me quieren obligar a firmar renuncia?",
            answer:
              "No firmes documentos en blanco ni textos que no entiendas. Pide copia, conserva mensajes o correos, anota fechas y solicita que cualquier propuesta de pago venga desglosada por escrito.",
          },
          {
            question: "¿Firmar renuncia cambia mi finiquito o liquidación?",
            answer:
              "Puede cambiar la forma en que se interpreta la salida. Una renuncia suele llevar a finiquito; un despido o convenio con indemnización puede requerir revisar liquidación además de prestaciones pendientes.",
          },
          {
            question: "¿Puedo pedir copia antes de firmar?",
            answer:
              "Sí. Antes de firmar conviene leer con calma, pedir copia del documento y confirmar que fechas, salario, causa de salida y desglose de pago coincidan con tu historial laboral.",
          },
          ...commonFaq,
        ],
      };
    case "que-pasa-si-no-me-pagan-finiquito":
      return {
        quickAnswer:
          "Si no te pagan finiquito, documenta fecha de salida, recibos, contrato y mensajes; pide un desglose por escrito y una fecha de pago. Si no hay respuesta, busca orientación laboral.",
        faqs: [
          {
            question: "¿Cuánto tiempo tiene la empresa para pagar finiquito?",
            answer:
              "Lo más práctico es pedir por escrito una fecha concreta de pago y el desglose de conceptos. Si pasan los días sin respuesta o el monto no coincide, busca orientación laboral con tus documentos a la mano.",
          },
          {
            question: "¿Qué documentos necesito si no me pagan finiquito?",
            answer:
              "Reúne contrato, recibos de nómina, fecha de ingreso, fecha de salida, mensajes de la empresa, comprobantes de vacaciones y cualquier propuesta de pago o recibo que te hayan dado.",
          },
          {
            question: "¿Puedo calcular una referencia antes de reclamar?",
            answer:
              "Sí. Una estimación por salario pendiente, aguinaldo, vacaciones y prima vacacional te ayuda a ordenar el reclamo y detectar si la empresa omitió algún concepto.",
          },
          ...commonFaq,
        ],
      };
    case "diferencia-finiquito-liquidacion":
      return {
        quickAnswer:
          "Finiquito y liquidación no son lo mismo. El finiquito cubre prestaciones pendientes; la liquidación puede incluir indemnización si existe despido o acuerdo con pago indemnizatorio.",
        faqs: [
          {
            question: "¿Me toca finiquito o liquidación si me despiden?",
            answer:
              "En un despido se revisan prestaciones pendientes y, según el caso, posibles conceptos de liquidación o indemnización. Por eso conviene separar finiquito, indemnización y prima de antigüedad.",
          },
          {
            question: "¿La liquidación incluye finiquito?",
            answer:
              "Muchas propuestas de liquidación incluyen también conceptos de finiquito, pero deben aparecer separados. Pide desglose para saber qué parte corresponde a prestaciones ya generadas.",
          },
          {
            question: "¿Por qué la empresa dice finiquito si fue despido?",
            answer:
              "A veces se usa finiquito como nombre general del pago final. Lo importante es revisar la causa de salida, el documento que firmas y los conceptos incluidos, no solo el título del recibo.",
          },
          ...commonFaq,
        ],
      };
    case "aguinaldo-si-renuncio-antes-de-diciembre":
      return {
        quickAnswer:
          "Si renuncias antes de diciembre, normalmente revisas aguinaldo proporcional por los días trabajados en el año. Usa salario diario, días de aguinaldo y días trabajados para estimarlo.",
        faqs: [
          {
            question: "¿Tengo aguinaldo si renuncio antes de diciembre?",
            answer:
              "Si trabajaste parte del año, puedes revisar el aguinaldo proporcional dentro del finiquito. No necesitas llegar a diciembre para estimar la parte generada.",
          },
          {
            question: "¿Cómo se calcula el aguinaldo proporcional al renunciar?",
            answer:
              "Una referencia simple es salario diario por días de aguinaldo, multiplicado por días trabajados en el año y dividido entre días del año. Usa los días de aguinaldo de tu contrato si son mayores al mínimo.",
          },
          {
            question: "¿El aguinaldo proporcional va dentro del finiquito?",
            answer:
              "En una renuncia suele revisarse dentro del finiquito, junto con salario pendiente, vacaciones proporcionales y prima vacacional. Pide que aparezca separado para poder verificarlo.",
          },
          ...commonFaq,
        ],
      };
    case "vacaciones-proporcionales-mexico":
      return {
        quickAnswer:
          "Las vacaciones proporcionales se calculan multiplicando los días de vacaciones que corresponden según tu antigüedad (desde 12 días en el primer año) por los días trabajados del ciclo actual entre 365, y multiplicando ese resultado por tu salario diario bruto. Además, corresponde una prima vacacional mínima del 25% sobre ese importe.",
        faqs: [
          {
            question: "¿Cuántos días de vacaciones corresponden por año en México?",
            answer:
              "Con la tabla vigente de la LFT, corresponden 12 días en el primer año y aumentan 2 días por año hasta llegar a 20 días en el quinto año; a partir del sexto año suben 2 días por cada cinco años de antigüedad.",
          },
          {
            question: "¿Cómo se calcula la prima vacacional de vacaciones proporcionales?",
            answer:
              "La prima vacacional mínima legal es del 25% sobre el importe de las vacaciones proporcionales. Si tu contrato o empresa otorga un porcentaje mayor, debes usar ese porcentaje para tu cálculo real.",
          },
          {
            question: "¿La calculadora descuenta días de vacaciones ya disfrutados?",
            answer:
              "No. La calculadora estima las vacaciones proporcionales y su prima vacacional del ciclo de servicio actual sin descontar vacaciones ya tomadas ni sumar saldos de ciclos anteriores; revisa esos días aparte con tus recibos.",
          },
          ...commonFaq,
        ],
      };
    case "vacaciones-si-renuncio":
      return {
        quickAnswer:
          "Si renuncias, no pierdes las vacaciones proporcionales generadas en tu ciclo actual ni la prima vacacional mínima del 25%. Ambos conceptos suelen incluirse en el finiquito, ajustando por separado los días que ya hayas disfrutado o los saldos pendientes de ciclos anteriores.",
        faqs: [
          {
            question: "¿Me pagan las vacaciones no disfrutadas si renuncio voluntariamente?",
            answer:
              "Sí. Las vacaciones generadas y no disfrutadas, así como las proporcionales del ciclo en curso y su prima vacacional mínima del 25%, forman parte de los conceptos que se revisan en el finiquito por renuncia.",
          },
          {
            question: "¿Qué pasa si ya tomé parte de mis vacaciones antes de renunciar?",
            answer:
              "La empresa puede descontar del saldo del ciclo los días de vacaciones que ya hayas disfrutado con autorización. Conserva tus solicitudes aprobadas y recibos para verificar que el descuento coincida.",
          },
          {
            question: "¿Cómo estimar mis vacaciones al renunciar con la herramienta?",
            answer:
              "Usa la calculadora de vacaciones proporcionales con tu salario diario bruto, fecha de ingreso y fecha de salida. La herramienta estima el ciclo actual sin descontar días ya tomados ni sumar años previos.",
          },
          ...commonFaq,
        ],
      };
    case "como-calcular-finiquito-mexico":
      return {
        quickAnswer:
          "Para calcular el finiquito en México, suma cuatro conceptos brutos: días trabajados pendientes de pago, aguinaldo proporcional (mínimo 15 días al año), vacaciones proporcionales según tu antigüedad y prima vacacional mínima del 25% sobre esas vacaciones. Revisa cada concepto por separado antes de firmar.",
        faqs: [
          {
            question: "¿Qué datos necesito para calcular mi finiquito?",
            answer:
              "Necesitas tu salario diario bruto, fecha de ingreso, fecha de salida y días trabajados pendientes de pago. Si tienes días de vacaciones ya tomados o prestaciones superiores a las mínimas de ley, tenlos a la mano para ajustar la revisión.",
          },
          {
            question: "¿Cómo se calcula la parte proporcional de aguinaldo y vacaciones?",
            answer:
              "El aguinaldo proporcional toma el mínimo de 15 días por los días trabajados en el año calendario dividido entre los días del año (365 o 366 en bisiesto). Las vacaciones proporcionales usan los días de tu tabla de antigüedad por los días del ciclo actual entre 365, más 25% de prima vacacional.",
          },
          {
            question: "¿Cuándo puede variar el monto frente a una estimación base?",
            answer:
              "Puede variar por comisiones o bonos variables, prestaciones superiores en contrato, descuentos de vacaciones ya disfrutadas, retenciones fiscales aplicables o conceptos adicionales en convenios de salida.",
          },
          ...commonFaq,
        ],
      };
    case "como-calcular-liquidacion-por-despido":
      return {
        quickAnswer:
          "Para calcular una liquidación por despido, separa primero los conceptos de finiquito (salario pendiente, aguinaldo y vacaciones proporcionales con prima) de los conceptos indemnizatorios: tres meses de salario (90 días), 20 días por cada año completo de servicio cuando apliquen y prima de antigüedad de 12 días por año topada a dos veces el salario mínimo vigente.",
        faqs: [
          {
            question: "¿Qué incluye una estimación completa de liquidación por despido?",
            answer:
              "Incluye los conceptos proporcionales de finiquito más los posibles conceptos de liquidación: indemnización constitucional de 90 días, 20 días por año completo de servicio según el caso y prima de antigüedad de 12 días por año.",
          },
          {
            question: "¿Cómo se aplica el tope de la prima de antigüedad en 2026?",
            answer:
              "La prima de antigüedad se calcula con 12 días por año de servicio usando tu salario diario, con un tope máximo equivalente a dos veces el salario mínimo vigente ($630.08 MXN diarios en zona general y $881.74 MXN en zona libre de frontera norte en 2026).",
          },
          {
            question: "¿La calculadora decide qué conceptos corresponden a mi caso?",
            answer:
              "No. La calculadora suma los conceptos del desglose sin preguntar por la causa de separación ni excluir automáticamente los que no correspondan a tu situación; verifica qué conceptos aplican antes de tomar el total como referencia.",
          },
          ...commonFaq,
        ],
      };
    case "liquidacion-por-despido-injustificado":
      return {
        quickAnswer:
          "En un despido injustificado, además de tus prestaciones pendientes de finiquito (salario, aguinaldo, vacaciones y prima vacacional), se revisan la indemnización constitucional de tres meses de salario, la prima de antigüedad de 12 días por año (topada a 2 salarios mínimos) y, según el supuesto legal, 20 días por año.",
        faqs: [
          {
            question: "¿Cuál es la diferencia entre finiquito y liquidación por despido?",
            answer:
              "El finiquito cubre prestaciones ya devengadas y proporcionales que corresponden incluso en renuncia. La liquidación agrega conceptos indemnizatorios cuando la separación ocurre sin causa justificada o mediante convenio que los contemple.",
          },
          {
            question: "¿Qué hago si me despiden y me piden firmar renuncia?",
            answer:
              "No firmes una carta de renuncia si no es voluntaria. Pide copia de cualquier documento, conserva mensajes o avisos de separación, solicita el desglose por escrito y busca orientación en PROFEDET o el centro de conciliación.",
          },
          {
            question: "¿Se incluyen salarios caídos en la calculadora del sitio?",
            answer:
              "No. La calculadora del sitio ofrece una estimación educativa de indemnización base y prestaciones proporcionales; conceptos procesales como salarios caídos dependen de cada caso o resolución laboral.",
          },
          ...commonFaq,
        ],
      };
    case "aguinaldo-proporcional-renuncia":
      return {
        quickAnswer:
          "Si renuncias antes de diciembre, tienes derecho al aguinaldo proporcional por los días trabajados durante el año. Con la base mínima de 15 días de la LFT, se calcula multiplicando tu salario diario por 15, por los días trabajados en el año calendario y dividiendo entre los días del año.",
        faqs: [
          {
            question: "¿Pierdo el aguinaldo si renuncio voluntariamente antes de diciembre?",
            answer:
              "No. La Ley Federal del Trabajo reconoce el pago proporcional del aguinaldo para quienes no completaron el año de servicios, sin importar que la terminación sea por renuncia voluntaria.",
          },
          {
            question: "¿Desde qué fecha se cuentan los días para el aguinaldo proporcional?",
            answer:
              "Se cuentan desde el 1 de enero del año en curso o desde tu fecha de ingreso si entraste después del 1 de enero, hasta tu último día trabajado, inclusive.",
          },
          {
            question: "¿Qué pasa si mi contrato otorga más de 15 días de aguinaldo?",
            answer:
              "La calculadora aplica el mínimo legal de 15 días. Si tu empresa ofrece 20 o 30 días, puedes multiplicar el resultado proporcional obtenido entre 15 y luego por los días de tu contrato.",
          },
          ...commonFaq,
        ],
      };
    case "prima-vacacional-mexico":
      return {
        quickAnswer:
          "La prima vacacional mínima en México es del 25% adicional sobre el salario correspondiente a los días de vacaciones. Se paga tanto al disfrutar tus días de descanso como de forma proporcional dentro del finiquito cuando termina la relación laboral.",
        faqs: [
          {
            question: "¿Cómo se calcula la prima vacacional del 25%?",
            answer:
              "Primero calcula el monto de tus días de vacaciones (días de vacaciones × salario diario) y luego multiplica ese importe por 0.25. Por ejemplo, sobre $4,000 MXN de vacaciones, la prima mínima es de $1,000 MXN.",
          },
          {
            question: "¿La prima vacacional sustituye el pago de los días de vacaciones?",
            answer:
              "No. Los días de vacaciones se pagan con tu salario ordinario y la prima vacacional es un pago adicional equivalente al menos al 25% de ese monto.",
          },
          {
            question: "¿Dónde aparece la prima vacacional en un finiquito?",
            answer:
              "Debe mostrarse como un renglón separado junto a las vacaciones proporcionales o no disfrutadas. Si te entregan un total global sin desglose, pide que separen ambos conceptos.",
          },
          ...commonFaq,
        ],
      };
    case "salario-diario-integrado-ejemplo":
      return {
        quickAnswer:
          "Con las prestaciones mínimas de ley en el primer año (15 días de aguinaldo y 12 días de vacaciones con 25% de prima vacacional), el factor de integración aproximado es de 1.049315. Para un salario diario bruto de $500 MXN, el Salario Diario Integrado (SDI) estimado es de $524.66 MXN.",
        faqs: [
          {
            question: "¿Qué prestaciones mínimas incluye la calculadora de SDI?",
            answer:
              "La calculadora integra únicamente el salario diario base junto con el mínimo legal de 15 días de aguinaldo y los días de vacaciones según antigüedad con 25% de prima vacacional; no incluye bonos ni comisiones variables.",
          },
          {
            question: "¿La calculadora muestra en pantalla el factor de integración?",
            answer:
              "No. La herramienta muestra directamente el Salario Diario Integrado estimado en pesos (por ejemplo, $524.66 MXN para $500 MXN diarios con 1 año completo), mientras que los factores de referencia sirven solo como guía ilustrativa.",
          },
          {
            question: "¿Por qué cambia el SDI según los años de antigüedad?",
            answer:
              "Porque al aumentar los años completos de servicio suben los días de vacaciones de la tabla vigente (de 12 días en el año 1 a 14 en el año 2, etc.), lo que eleva ligeramente la proporción diaria de la prima vacacional.",
          },
          ...commonFaq,
        ],
      };
    case "cuanto-me-toca-de-finiquito":
      return {
        quickAnswer:
          "No existe una cifra fija de finiquito: depende de tu salario diario, fechas de ingreso y salida, días trabajados pendientes de pago y vacaciones no disfrutadas. Para conocer tu referencia bruta, suma salario pendiente, aguinaldo proporcional, vacaciones proporcionales y 25% de prima vacacional.",
        faqs: [
          {
            question: "¿Cómo saber si la oferta de finiquito de mi empresa es correcta?",
            answer:
              "Pide el desglose por escrito de cada concepto y verifica qué salario diario y fechas usó la empresa. Luego compáralo renglón por renglón contra tu estimación en la calculadora.",
          },
          {
            question: "¿Por qué dos personas con el mismo sueldo reciben distinto finiquito?",
            answer:
              "Porque el cálculo proporcional depende de la fecha de ingreso, la fecha de salida, los días de nómina pendientes, las vacaciones ya disfrutadas en el ciclo y si existen prestaciones superiores.",
          },
          {
            question: "¿El finiquito incluye prima de antigüedad al renunciar?",
            answer:
              "En renuncia voluntaria, la prima de antigüedad de 12 días por año suele revisarse cuando se cumplen 15 años o más de servicio, conforme a la orientación general de la LFT y PROFEDET.",
          },
          ...commonFaq,
        ],
      };
    case "finiquito-si-trabaje-6-meses":
      return {
        quickAnswer:
          "Aunque hayas trabajado seis meses, sí te corresponde finiquito con prestaciones proporcionales: salario pendiente de los días trabajados, aguinaldo proporcional (sobre la base mínima de 15 días al año), vacaciones proporcionales (sobre los 12 días del primer año) y 25% de prima vacacional.",
        faqs: [
          {
            question: "¿Necesito cumplir un año trabajado para recibir aguinaldo y vacaciones en mi finiquito?",
            answer:
              "No. Tanto el aguinaldo como las vacaciones y su prima vacacional se generan de manera proporcional desde los primeros días trabajados y deben revisarse en el finiquito aunque no hayas cumplido el año.",
          },
          {
            question: "¿Debo calcular mi finiquito con «6 meses» exactos o con fechas reales?",
            answer:
              "Usa siempre tu fecha exacta de ingreso y tu último día trabajado. En relaciones de pocos meses, una diferencia de algunos días cambia tanto el proporcional de aguinaldo como el de vacaciones.",
          },
          {
            question: "¿Me toca liquidación si salgo a los 6 meses?",
            answer:
              "Si saliste por renuncia voluntaria, corresponde finiquito con prestaciones proporcionales. Si fue despido injustificado, además del finiquito se revisan los conceptos de indemnización correspondientes.",
          },
          ...commonFaq,
        ],
      };
    case "prima-antiguedad-finiquito-liquidacion":
      return {
        quickAnswer:
          "La prima de antigüedad se estima con 12 días de salario por cada año completo de servicio, usando como base tu salario diario con un tope equivalente a dos veces el salario mínimo vigente ($630.08 MXN diarios en zona general y $881.74 MXN en frontera norte en 2026). Puede revisarse en liquidaciones por despido y, según orientación de PROFEDET, en renuncias con 15 años o más de servicio.",
        faqs: [
          {
            question: "¿Cómo se aplica el tope de dos salarios mínimos en la prima de antigüedad?",
            answer:
              "Si tu salario diario es mayor al doble del salario mínimo vigente, la calculadora toma el doble del mínimo como salario base para multiplicar por 12 días y por los años completos de antigüedad.",
          },
          {
            question: "¿Cuándo corresponde prima de antigüedad si renuncio voluntariamente?",
            answer:
              "De acuerdo con la orientación pública de PROFEDET, en renuncia voluntaria suele revisarse cuando la persona trabajadora cumple 15 años o más de servicio.",
          },
          {
            question: "¿La prima de antigüedad sustituye al finiquito o a los tres meses de liquidación?",
            answer:
              "No. Es un concepto independiente que debe desglosarse aparte de salarios pendientes, aguinaldo, vacaciones proporcionales y la indemnización constitucional de 90 días cuando aplique.",
          },
          ...commonFaq,
        ],
      };
    case "liquidacion-tres-meses-salario":
      return {
        quickAnswer:
          "Los tres meses de salario corresponden a 90 días de salario usados como referencia de indemnización constitucional en escenarios de despido injustificado. Este concepto es adicional al finiquito de prestaciones pendientes y debe aparecer separado de 20 días por año y prima de antigüedad.",
        faqs: [
          {
            question: "¿Cómo calcula la herramienta los tres meses de salario en una liquidación?",
            answer:
              "La calculadora multiplica tu salario diario por 90 días para mostrar una estimación bruta de la indemnización constitucional, separada de los demás renglones del desglose.",
          },
          {
            question: "¿Si recibo tres meses de indemnización también me corresponden vacaciones y aguinaldo?",
            answer:
              "Sí. Los salarios pendientes, aguinaldo proporcional, vacaciones proporcionales y prima vacacional forman parte del finiquito por prestaciones ya devengadas y se revisan aparte de los tres meses.",
          },
          {
            question: "¿Corresponden los tres meses de salario si firmé una renuncia voluntaria?",
            answer:
              "En una renuncia voluntaria normalmente solo se revisa finiquito, no indemnización constitucional. Si firmaste bajo presión tras un despido o existe convenio, busca orientación antes de aceptar.",
          },
          ...commonFaq,
        ],
      };
    case "veinte-dias-por-ano-liquidacion":
      return {
        quickAnswer:
          "El concepto de 20 días por año se estima multiplicando 20 días de salario por cada año completo de servicio trabajado. En una propuesta de liquidación debe mostrarse separado del finiquito, de los 90 días constitucionales y de la prima de antigüedad, ya que su procedencia depende de cada caso o acuerdo.",
        faqs: [
          {
            question: "¿Cómo estima la calculadora los 20 días por año?",
            answer:
              "Toma tus años completos de antigüedad entre la fecha de ingreso y la fecha de salida, y multiplica esos años por 20 días y por tu salario diario bruto en el renglón correspondiente.",
          },
          {
            question: "¿Los 20 días por año aplican automáticamente en cualquier despido o renuncia?",
            answer:
              "No en todos los casos. La calculadora muestra el renglón de forma educativa dentro del desglose, pero no decide qué conceptos proceden legalmente según tu causa de separación o convenio.",
          },
          {
            question: "¿Por qué conviene pedir este concepto desglosado en el recibo?",
            answer:
              "Separar los 20 días por año evita que la empresa mezcle indemnizaciones con prestaciones pendientes del finiquito y permite verificar qué años completos tomó como base.",
          },
          ...commonFaq,
        ],
      };
    case "isr-finiquito-mexico":
      return {
        quickAnswer:
          "Las calculadoras del sitio muestran estimaciones brutas en pesos mexicanos y no calculan retenciones exactas de ISR. El tratamiento fiscal de un finiquito o liquidación cambia según cada concepto, sus exenciones aplicables y la forma de pago, por lo que conviene pedir un recibo de nómina con percepciones gravadas, exentas y retenciones desglosadas.",
        faqs: [
          {
            question: "¿Por qué las calculadoras no descuentan ISR automáticamente?",
            answer:
              "Porque el cálculo fiscal depende de tablas vigentes, ingresos del periodo, partes exentas y conceptos específicos del recibo final. Mostrar importes brutos permite revisar primero que las prestaciones base estén completas.",
          },
          {
            question: "¿Qué debe mostrar mi recibo sobre el ISR del finiquito?",
            answer:
              "Debe separar cada percepción (salario pendiente, aguinaldo, vacaciones, prima vacacional o indemnización) e indicar qué importe es gravado, qué parte está exenta y cuánto se retuvo de ISR.",
          },
          {
            question: "¿Cómo uso la estimación bruta para revisar un pago neto?",
            answer:
              "Primero compara concepto por concepto tu estimación bruta contra las percepciones antes de impuestos del recibo; después revisa las retenciones de ISR con nómina, contador o recursos humanos.",
          },
          ...commonFaq,
        ],
      };
    case "checklist-antes-firmar-finiquito":
      return {
        quickAnswer:
          "Antes de firmar un finiquito, reúne contrato, recibos de nómina y control de vacaciones; confirma por separado salario pendiente, aguinaldo proporcional, vacaciones y prima vacacional; y evita firmar hojas en blanco, fechas alteradas o renuncias que no correspondan a tu salida.",
        faqs: [
          {
            question: "¿Qué cuatro documentos conviene reunir antes de revisar un finiquito?",
            answer:
              "Contrato laboral, últimos recibos de nómina, historial o solicitudes de vacaciones y cualquier aviso o mensaje que acredite tu fecha de ingreso y tu último día trabajado.",
          },
          {
            question: "¿Qué conceptos básicos deben aparecer desglosados en el pago?",
            answer:
              "Salario pendiente por días trabajados no pagados, aguinaldo proporcional, vacaciones proporcionales o no disfrutadas y prima vacacional mínima del 25%, además de prima de antigüedad o variables cuando correspondan.",
          },
          {
            question: "¿Qué hago si me piden firmar sin entregar desglose o sin copia?",
            answer:
              "Pide tiempo para leer con calma, solicita el desglose por escrito y una copia del documento. Si hay presión para firmar o una diferencia importante, busca orientación en PROFEDET antes de aceptar.",
          },
          ...commonFaq,
        ],
      };
    case "recibo-finiquito-que-debe-incluir":
      return {
        quickAnswer:
          "Un recibo de finiquito claro debe incluir tus datos laborales (nombre, puesto, fecha de ingreso, último día trabajado, salario diario y motivo de salida) y el desglose separado de salario pendiente, aguinaldo proporcional, vacaciones, prima vacacional y retenciones.",
        faqs: [
          {
            question: "¿Qué datos de identificación debo revisar primero en un recibo de finiquito?",
            answer:
              "Verifica que tu nombre, fecha de ingreso, fecha de salida, salario diario base y causa de terminación coincidan exactamente con tu relación laboral, ya que cualquier error altera los días proporcionales.",
          },
          {
            question: "¿Basta con que el recibo muestre un solo monto total de finiquito?",
            answer:
              "No es recomendable. Un total global sin desglose impide saber si te pagaron días pendientes de nómina, aguinaldo proporcional, vacaciones y prima vacacional completos o si faltó algún concepto.",
          },
          {
            question: "¿Qué cláusulas debo leer con cuidado antes de firmar?",
            answer:
              "Revisa si el texto incluye manifestación de renuncia, conformidad total o liberación amplia de reclamaciones. Si una cláusula no refleja cómo ocurrió la salida o el pago no coincide, pide aclaración antes de firmar.",
          },
          ...commonFaq,
        ],
      };
    case "aguinaldo-por-dias-trabajados":
      return {
        quickAnswer:
          "El aguinaldo por días trabajados se estima multiplicando tu salario diario bruto por los días de aguinaldo (mínimo 15 días según la LFT), multiplicando por los días trabajados dentro del año calendario y dividiendo entre los días del año (365 o 366 si es bisiesto).",
        faqs: [
          {
            question: "¿Desde qué día se cuentan los días trabajados para el aguinaldo?",
            answer:
              "Si ingresaste antes del 1 de enero del año en curso, se cuentan desde el 1 de enero hasta tu fecha de salida; si entraste después, se cuentan desde tu fecha de ingreso inclusive.",
          },
          {
            question: "¿Puedo usar meses aproximados en lugar de días exactos?",
            answer:
              "Conviene usar días calendario exactos entre tu fecha de inicio en el año y la fecha de salida, ya que tomar meses cerrados puede dejar fuera días trabajados al principio o al final de la relación.",
          },
          {
            question: "¿Cómo ajusto el cálculo si mi empresa da 20 o 30 días de aguinaldo?",
            answer:
              "La calculadora fija el mínimo legal de 15 días y muestra un importe bruto. Si tu contrato otorga más días, divide el resultado obtenido entre 15 y multiplícalo por los días pactados en tu contrato.",
          },
          ...commonFaq,
        ],
      };
    case "prima-vacacional-en-finiquito":
      return {
        quickAnswer:
          "En el finiquito, la prima vacacional corresponde al menos al 25% adicional sobre el monto de tus vacaciones proporcionales o pendientes no disfrutadas. Por ejemplo, si tus vacaciones equivalen a $2,000 MXN, la prima vacacional mínima es de $500 MXN.",
        faqs: [
          {
            question: "¿La prima vacacional se calcula sobre todo el finiquito o solo sobre vacaciones?",
            answer:
              "Se calcula únicamente sobre el importe de los días de vacaciones (proporcionales o pendientes no disfrutados), nunca sobre salarios pendientes ni aguinaldo.",
          },
          {
            question: "¿Cómo aparece la prima vacacional en la calculadora de finiquito?",
            answer:
              "La herramienta suma vacaciones proporcionales del ciclo actual más el 25% de prima vacacional mínima en el renglón de vacaciones y prima vacacional. Para ver ambos importes separados, puedes usar también la calculadora de vacaciones.",
          },
          {
            question: "¿Qué pasa si mi contrato establece una prima vacacional mayor al 25%?",
            answer:
              "Si tu contrato o política interna otorga 30%, 50% u otro porcentaje superior, debes sustituir el 25% por ese porcentaje sobre el monto de vacaciones para revisar la oferta de tu empresa.",
          },
          ...commonFaq,
        ],
      };
    case "vacaciones-no-disfrutadas-finiquito":
      return {
        quickAnswer:
          "Las vacaciones generadas y no disfrutadas al terminar la relación laboral deben revisarse en el finiquito junto con su prima vacacional mínima del 25%. La calculadora estima las vacaciones proporcionales del ciclo actual; si tienes días acumulados de ciclos anteriores, agrégalos por separado con tus comprobantes.",
        faqs: [
          {
            question: "¿La calculadora incluye vacaciones pendientes de años anteriores?",
            answer:
              "No. La herramienta estima únicamente la parte proporcional del ciclo de servicio en curso y no descuenta días ya tomados ni suma saldos acumulados de ciclos previos.",
          },
          {
            question: "¿Las vacaciones no disfrutadas también llevan prima vacacional?",
            answer:
              "Sí. Al revisarse en el finiquito, sobre el importe de los días de vacaciones pendientes corresponde también la prima vacacional mínima del 25% o el porcentaje superior pactado en tu contrato.",
          },
          {
            question: "¿Qué documentos ayudan a comprobar días de vacaciones pendientes?",
            answer:
              "Conserva recibos de nómina donde aparezca el pago de prima vacacional, solicitudes aprobadas, correos o reportes internos de saldo de vacaciones para evitar descuentos no autorizados.",
          },
          ...commonFaq,
        ],
      };
    case "salario-pendiente-finiquito":
      return {
        quickAnswer:
          "El salario pendiente en el finiquito corresponde a los días ya trabajados entre tu último periodo de nómina pagado y tu último día trabajado. Se calcula multiplicando esos días pendientes por tu salario diario bruto y debe aparecer separado de aguinaldo, vacaciones e indemnizaciones.",
        faqs: [
          {
            question: "¿Cómo capturo el salario pendiente en la calculadora de finiquito?",
            answer:
              "Cuenta los días transcurridos después de tu último recibo pagado hasta tu último día trabajado e ingrésalos en el campo «Días pendientes de pago». La herramienta los multiplica por tu salario diario bruto.",
          },
          {
            question: "¿El salario pendiente puede pagarse como parte de las vacaciones o aguinaldo?",
            answer:
              "No. Son días ordinarios ya laborados que la empresa aún te debe; deben sumarse aparte del aguinaldo proporcional, las vacaciones proporcionales y la prima vacacional.",
          },
          {
            question: "¿Qué reviso si la empresa dice que ya cubrió esos días?",
            answer:
              "Pide el comprobante o recibo de nómina del último periodo pagado y confirma qué fechas abarca. Comparar la fecha de corte de nómina con tu último día trabajado aclara cuántos días faltan por pagar.",
          },
          ...commonFaq,
        ],
      };
    default:
      return {};
  }
}

function legal(slug: string, h1: string, intro: string): SitePage {
  const wasUpdated = UPDATED_SLUGS.has(slug);
  return {
    slug,
    kind: "legal",
    title: `${h1} | Calculadoras Laborales MX`,
    description: intro,
    h1,
    intro,
    sections: getLegalSections(slug),
    ...(wasUpdated ? { updatedDate: RELEASE_UPDATED_DATE, updatedIso: RELEASE_UPDATED_ISO } : {}),
  };
}
