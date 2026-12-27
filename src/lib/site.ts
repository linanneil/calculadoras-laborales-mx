export const SITE = {
  name: "Calculadoras Laborales MX",
  description:
    "Herramientas gratuitas para estimar finiquito, liquidación, aguinaldo, vacaciones y salario diario integrado en México.",
  url: import.meta.env.SITE || "https://herramientaslaborales.com",
  locale: "es-MX",
  author: "Calculadoras Laborales MX",
  contactEmail: "service@herramientaslaborales.com",
};

export const BASE_PATH = (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");

export function withBase(path: string): string {
  if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("#")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!BASE_PATH) return normalized;
  return normalized === "/" ? `${BASE_PATH}/` : `${BASE_PATH}${normalized}`;
}

export function pagePath(slug = ""): string {
  return slug ? withBase(`/${slug}/`) : withBase("/");
}

export const formatMxn = (value: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

export const updatedDate = "21 de junio de 2026";
export const updatedIsoDate = "2026-06-21";
export const RELEASE_UPDATED_DATE = "27 de diciembre de 2026";
export const RELEASE_UPDATED_ISO = "2026-12-27";

export const analytics = {
  gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID || "",
};
