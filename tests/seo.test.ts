import { describe, expect, it } from "vitest";
import { canonicalHomePath, indexHtmlRedirectScript } from "../src/lib/indexRedirect.mjs";
import { getPageBySlug } from "../src/lib/pages";

describe("homepage index.html canonicalization", () => {
  it("maps only the root index.html file to /", () => {
    expect(canonicalHomePath("/index.html")).toBe("/");
    expect(canonicalHomePath("/index.html", "/")).toBe("/");
    expect(canonicalHomePath("/")).toBeNull();
    expect(canonicalHomePath("/calculadora-finiquito/")).toBeNull();
    expect(canonicalHomePath("/calculadora-finiquito/index.html")).toBeNull();
    expect(canonicalHomePath("/guias/index.html")).toBeNull();
    expect(canonicalHomePath("/index.html/")).toBeNull();
  });

  it("respects a project base path without redirecting nested pages", () => {
    expect(canonicalHomePath("/repo/index.html", "/repo/")).toBe("/repo/");
    expect(canonicalHomePath("/repo/", "/repo")).toBeNull();
    expect(canonicalHomePath("/repo/calculadora-aguinaldo/index.html", "/repo")).toBeNull();
  });

  it("emits a replace script that keeps query and hash", () => {
    const script = indexHtmlRedirectScript("/");
    expect(script).toContain('"/index.html"');
    expect(script).toContain('location.pathname!==indexPath');
    expect(script).toContain("location.replace(target+location.search+location.hash)");
    expect(indexHtmlRedirectScript("/repo")).toContain('"/repo/index.html"');
  });
});

describe("spanish public copy", () => {
  it("keeps calculator slugs and the about title suffix", () => {
    expect(getPageBySlug("calculadora-liquidacion")?.tool).toBe("liquidacion");
    expect(getPageBySlug("calculadora-vacaciones")?.slug).toBe("calculadora-vacaciones");
    expect(getPageBySlug("veinte-dias-por-ano-liquidacion")?.slug).toBe("veinte-dias-por-ano-liquidacion");
    expect(getPageBySlug("about")?.title).toBe("Acerca de Calculadoras Laborales MX | Calculadoras Laborales MX");
    expect(getPageBySlug("about")?.h1).toBe("Acerca de Calculadoras Laborales MX");
  });

  it("restores accents on finiquito and vacaciones copy", () => {
    const finiquito = getPageBySlug("calculadora-finiquito");
    const vacaciones = getPageBySlug("calculadora-vacaciones");
    expect(finiquito?.quickAnswer).toContain("México");
    expect(finiquito?.quickAnswer).toContain("días");
    expect(finiquito?.description).not.toMatch(/(?<![\p{L}\p{N}_-])Mexico(?![\p{L}\p{N}_-])/u);
    expect(vacaciones?.title).toMatch(/México/);
    expect(vacaciones?.description).toMatch(/México/);
    expect(vacaciones?.description).toMatch(/días/);
    expect(vacaciones?.intro).toMatch(/mínima/);
    expect(vacaciones?.sections.map((section) => section.body).join(" ")).toMatch(/año/);
    expect(JSON.stringify(vacaciones)).not.toMatch(/(?<![\p{L}\p{N}_-])ano(?![\p{L}\p{N}_-])/u);
    expect(JSON.stringify(finiquito)).toContain("liquidación");
    expect(getPageBySlug("renuncia-sin-preaviso-finiquito")?.h1).toBe("Renuncia sin preaviso: ¿afecta el finiquito?");
    expect(getPageBySlug("que-pasa-si-no-me-pagan-finiquito")?.h1).toBe("¿Qué pasa si no me pagan finiquito en México?");
    const unpaid = getPageBySlug("que-pasa-si-no-me-pagan-finiquito");
    expect(unpaid?.sections.some((section) => section.body.includes("indique"))).toBe(true);
    expect(JSON.stringify(unpaid)).not.toContain("indiqué");
  });

  it("fixes remaining Spanish accent typos and deepens core high-intent guides", () => {
    expect(getPageBySlug("finiquito-si-trabaje-6-meses")?.h1).toBe("Finiquito si trabajé 6 meses en México");
    expect(getPageBySlug("cuanto-me-toca-de-finiquito")?.description).toContain("cuánto");
    expect(getPageBySlug("privacy-policy")?.description).toContain("analítica");
    expect(getPageBySlug("privacy-policy")?.sections[1]?.title).toBe("Analítica y publicidad");
    expect(getPageBySlug("finiquito-por-renuncia-mexico")?.sections[0]?.body).toContain("Cuando renuncias");
    expect(getPageBySlug("me-pueden-obligar-a-firmar-renuncia")?.sections[1]?.body).toContain("comunicó");
    expect(getPageBySlug("que-pasa-si-no-me-pagan-finiquito")?.faqs?.[2]?.answer).toContain("omitió algún concepto");
    expect(getPageBySlug("diferencia-finiquito-liquidacion")?.faqs?.[1]?.answer).toContain("qué parte");
    expect(getPageBySlug("calculadora-finiquito-puebla")?.faqs?.[2]?.answer).toContain("por sí sola");

    const deepenedSlugs = [
      "vacaciones-proporcionales-mexico",
      "vacaciones-si-renuncio",
      "como-calcular-finiquito-mexico",
      "como-calcular-liquidacion-por-despido",
      "liquidacion-por-despido-injustificado",
      "aguinaldo-proporcional-renuncia",
      "prima-vacacional-mexico",
      "salario-diario-integrado-ejemplo",
      "cuanto-me-toca-de-finiquito",
      "finiquito-si-trabaje-6-meses",
    ];
    for (const slug of deepenedSlugs) {
      const page = getPageBySlug(slug);
      expect(page?.quickAnswer, `${slug} quickAnswer`).toBeTruthy();
      expect(page?.faqs?.length, `${slug} faqs`).toBe(5);
    }
  });

  it("fixes concept-guide accent typos and deepens 10 concept guides", () => {
    expect(getPageBySlug("salario-pendiente-finiquito")?.sections[0]?.body).toContain("todavía");
    expect(getPageBySlug("recibo-finiquito-que-debe-incluir")?.sections[2]?.body).toContain("cláusula");
    expect(getPageBySlug("vacaciones-no-disfrutadas-finiquito")?.sections[1]?.body).toContain("agrégalas");

    const conceptSlugs = [
      "prima-antiguedad-finiquito-liquidacion",
      "liquidacion-tres-meses-salario",
      "veinte-dias-por-ano-liquidacion",
      "isr-finiquito-mexico",
      "checklist-antes-firmar-finiquito",
      "recibo-finiquito-que-debe-incluir",
      "aguinaldo-por-dias-trabajados",
      "prima-vacacional-en-finiquito",
      "vacaciones-no-disfrutadas-finiquito",
      "salario-pendiente-finiquito",
    ];
    for (const slug of conceptSlugs) {
      const page = getPageBySlug(slug);
      expect(page?.quickAnswer, `${slug} quickAnswer`).toBeTruthy();
      expect(page?.faqs?.length, `${slug} faqs`).toBe(5);
    }
  });
});
