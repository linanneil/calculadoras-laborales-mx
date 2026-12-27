import { SITE, updatedIsoDate } from "./site";
import type { SitePage } from "./pages";

export type JsonLd = Record<string, unknown>;

type SchemaInput = {
  title: string;
  description: string;
  canonical: string;
  slug: string;
  page?: SitePage;
  updatedIso?: string;
};

export function buildStructuredData({ title, description, canonical, slug, page, updatedIso }: SchemaInput): JsonLd[] {
  const effectiveUpdatedIso = updatedIso ?? page?.updatedIso ?? updatedIsoDate;
  const homeUrl = new URL("/", SITE.url).toString();
  const organization = publisherSchema();
  const schemas: JsonLd[] = [
    {
      "@context": "https://schema.org",
      ...organization,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: homeUrl,
      inLanguage: SITE.locale,
      description: SITE.description,
      publisher: { "@id": organization["@id"] },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems(title, canonical, slug),
    },
  ];

  if (page?.kind === "tool") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: page.h1,
      url: canonical,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      inLanguage: SITE.locale,
      isAccessibleForFree: true,
      description,
      publisher: { "@id": organization["@id"] },
      dateModified: effectiveUpdatedIso,
    });
  }

  if (page?.kind === "article") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description,
      url: canonical,
      mainEntityOfPage: canonical,
      inLanguage: SITE.locale,
      author: { "@id": organization["@id"] },
      publisher: { "@id": organization["@id"] },
      datePublished: updatedIsoDate,
      dateModified: effectiveUpdatedIso,
    });
  }

  if (page?.kind === "legal" || slug === "guias" || slug === "") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page?.h1 ?? title.replace(/\s+\|\s+Calculadoras Laborales MX$/, ""),
      url: canonical,
      inLanguage: SITE.locale,
      description,
      publisher: { "@id": organization["@id"] },
      dateModified: effectiveUpdatedIso,
    });
  }

  return schemas;
}

function publisherSchema(): JsonLd {
  const organizationId = new URL("/#organization", SITE.url).toString();
  const logoUrl = new URL("/favicon.svg", SITE.url).toString();
  return {
    "@id": organizationId,
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.contactEmail,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "editorial support",
      email: SITE.contactEmail,
      availableLanguage: ["es-MX", "es"],
    },
    areaServed: {
      "@type": "Country",
      name: "México",
    },
    knowsAbout: [
      "finiquito en México",
      "liquidación laboral",
      "aguinaldo proporcional",
      "vacaciones proporcionales",
      "salario diario integrado",
      "Ley Federal del Trabajo",
    ],
  };
}

function breadcrumbItems(title: string, canonical: string, slug: string): JsonLd[] {
  const items: JsonLd[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: new URL("/", SITE.url).toString(),
    },
  ];

  if (slug) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: title.replace(/\s+\|\s+Calculadoras Laborales MX$/, ""),
      item: canonical,
    });
  }

  return items;
}
