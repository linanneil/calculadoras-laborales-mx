import { describe, expect, it } from "vitest";
import {
  BORDER_MINIMUM_WAGE_2026,
  GENERAL_MINIMUM_WAGE_2026,
  calculateFiniquito,
  calculateIntegratedDailySalary,
  calculateLiquidation,
  calculateVacations,
} from "../src/lib/labor";
import { getPageBySlug } from "../src/lib/pages";
import { formatMxn } from "../src/lib/site";

function pageVisibleText(slug: string): string {
  const page = getPageBySlug(slug);
  return [
    page?.intro,
    page?.quickAnswer,
    page?.quickAnswerHtml,
    ...(page?.sections.flatMap((section) => [section.title, section.html, section.body]) ?? []),
    ...(page?.faqs?.flatMap((faq) => [faq.question, faq.answer, faq.answerHtml]) ?? []),
  ].join("\n");
}

describe("main calculator pages worked examples and guardrails", () => {
  it("keeps finiquito worked examples aligned with calculateFiniquito", () => {
    const page = getPageBySlug("calculadora-finiquito");
    const visible = pageVisibleText("calculadora-finiquito");

    const ex1 = calculateFiniquito({
      dailySalary: 500,
      startDate: "2024-01-15",
      endDate: "2026-06-15",
      pendingSalaryDays: 5,
    });
    const ex2 = calculateFiniquito({
      dailySalary: GENERAL_MINIMUM_WAGE_2026,
      startDate: "2026-01-01",
      endDate: "2026-06-30",
      pendingSalaryDays: 7,
    });

    expect(page?.faqs).toHaveLength(5);
    expect(visible).not.toContain("\u200b");
    expect(visible).toContain(formatMxn(ex1.items[0].amount));
    expect(visible).toContain(formatMxn(ex1.items[1].amount));
    expect(visible).toContain(formatMxn(ex1.items[2].amount));
    expect(visible).toContain(formatMxn(ex1.total));
    expect(visible).toContain(formatMxn(ex2.items[0].amount));
    expect(visible).toContain(formatMxn(ex2.items[1].amount));
    expect(visible).toContain(formatMxn(ex2.total));
  });

  it("preserves PR #14 liquidación scope note and matches calculateLiquidation examples", () => {
    const page = getPageBySlug("calculadora-liquidacion");
    const visible = pageVisibleText("calculadora-liquidacion");

    const ex1 = calculateLiquidation({
      dailySalary: 500,
      startDate: "2024-01-15",
      endDate: "2026-06-15",
      pendingSalaryDays: 5,
      minimumWage: GENERAL_MINIMUM_WAGE_2026,
    });
    const ex2 = calculateLiquidation({
      dailySalary: 1000,
      startDate: "2023-01-01",
      endDate: "2026-06-30",
      pendingSalaryDays: 0,
      minimumWage: GENERAL_MINIMUM_WAGE_2026,
    });

    expect(page?.faqs).toHaveLength(5);
    expect(visible).not.toContain("\u200b");
    expect(visible).toContain(
      "La calculadora suma los conceptos del desglose sin preguntar por la causa de separación ni excluir automáticamente los que no correspondan a tu caso. Verifica cuáles son aplicables antes de usar el total como referencia.",
    );
    expect(visible).toContain(formatMxn(GENERAL_MINIMUM_WAGE_2026 * 2));
    expect(visible).toContain(formatMxn(BORDER_MINIMUM_WAGE_2026 * 2));
    for (const item of ex1.items) expect(visible).toContain(formatMxn(item.amount));
    expect(visible).toContain(formatMxn(ex1.total));
    for (const item of ex2.items) expect(visible).toContain(formatMxn(item.amount));
    expect(visible).toContain(formatMxn(ex2.total));
  });

  it("matches calculateVacations worked examples and vacation table", () => {
    const page = getPageBySlug("calculadora-vacaciones");
    const visible = pageVisibleText("calculadora-vacaciones");

    const ex1 = calculateVacations({
      dailySalary: 500,
      startDate: "2026-01-01",
      endDate: "2026-06-30",
    });
    const ex2 = calculateVacations({
      dailySalary: 600,
      startDate: "2023-01-15",
      endDate: "2026-06-15",
    });

    expect(page?.faqs).toHaveLength(5);
    expect(visible).not.toContain("\u200b");
    for (const item of ex1.items) expect(visible).toContain(formatMxn(item.amount));
    expect(visible).toContain(formatMxn(ex1.total));
    for (const item of ex2.items) expect(visible).toContain(formatMxn(item.amount));
    expect(visible).toContain(formatMxn(ex2.total));
  });

  it("matches calculateIntegratedDailySalary table and examples without claiming UI shows factor", () => {
    const page = getPageBySlug("calculadora-sueldo-diario-integrado");
    const visible = pageVisibleText("calculadora-sueldo-diario-integrado");

    expect(page?.faqs).toHaveLength(5);
    expect(visible).not.toContain("\u200b");
    for (const years of [1, 2, 3, 4, 5, 6]) {
      expect(visible).toContain(formatMxn(calculateIntegratedDailySalary(500, years)));
    }
    expect(visible).toContain("no imprime el factor");
  });
});
