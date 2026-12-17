import { describe, expect, it } from "vitest";
import {
  BORDER_MINIMUM_WAGE_2026,
  BORDER_MINIMUM_WAGE_2027,
  GENERAL_MINIMUM_WAGE_2026,
  GENERAL_MINIMUM_WAGE_2027,
  calculateAguinaldo,
  calculateFiniquito,
  calculateIntegratedDailySalary,
  calculateLiquidation,
  calculateVacations,
  daysBetween,
  getMinimumWageForDate,
  vacationDaysForYears,
} from "../src/lib/labor";

describe("labor calculations", () => {
  it("counts inclusive service days", () => {
    expect(daysBetween("2026-01-01", "2026-01-01")).toBe(1);
    expect(daysBetween("2026-01-01", "2026-01-31")).toBe(31);
    expect(daysBetween("2026-02-01", "2026-01-31")).toBe(0);
  });

  it("uses the Mexican vacation day table", () => {
    expect(vacationDaysForYears(1)).toBe(12);
    expect(vacationDaysForYears(5)).toBe(20);
    expect(vacationDaysForYears(6)).toBe(22);
    expect(vacationDaysForYears(11)).toBe(24);
  });

  it("calculates proportional aguinaldo with 15 minimum days", () => {
    const result = calculateAguinaldo({
      dailySalary: 500,
      startDate: "2026-01-01",
      endDate: "2026-06-30",
    });
    expect(result.total).toBeCloseTo((500 * 15 * 181) / 365, 2);
  });

  it("calculates aguinaldo only for days worked in the current year", () => {
    const result = calculateAguinaldo({
      dailySalary: 500,
      startDate: "2026-06-01",
      endDate: "2026-06-30",
    });
    expect(result.total).toBeCloseTo((500 * 15 * 30) / 365, 2);
  });

  it("uses leap-year days for aguinaldo when applicable", () => {
    const result = calculateAguinaldo({
      dailySalary: 366,
      startDate: "2024-01-01",
      endDate: "2024-12-31",
    });
    expect(result.total).toBeCloseTo(366 * 15, 2);
  });

  it("calculates vacations and premium", () => {
    const result = calculateVacations({
      dailySalary: 500,
      startDate: "2025-06-15",
      endDate: "2026-06-15",
    });
    expect(result.items).toHaveLength(2);
    expect(result.total).toBeGreaterThan(0);
  });

  it("combines finiquito concepts", () => {
    const result = calculateFiniquito({
      dailySalary: 500,
      startDate: "2024-01-15",
      endDate: "2026-06-15",
      pendingSalaryDays: 5,
    });
    expect(result.items[0]?.amount).toBe(2500);
    expect(result.total).toBeGreaterThan(2500);
  });

  it("includes liquidation concepts", () => {
    const result = calculateLiquidation({
      dailySalary: 500,
      startDate: "2023-01-01",
      endDate: "2026-01-01",
      pendingSalaryDays: 0,
    });
    expect(result.items[0]?.amount).toBe(45000);
    expect(result.total).toBeGreaterThan(45000);
  });

  it("handles invalid and negative inputs without negative totals", () => {
    const result = calculateFiniquito({
      dailySalary: -1,
      startDate: "bad",
      endDate: "bad",
      pendingSalaryDays: -3,
    });
    expect(result.total).toBe(0);
  });

  it("calculates integrated daily salary above base salary", () => {
    expect(calculateIntegratedDailySalary(500, 1)).toBeGreaterThan(500);
  });

  it("selects 2026 vs 2027 minimum wage by exit date and zone", () => {
    expect(getMinimumWageForDate("2026-12-31", "general")).toBe(GENERAL_MINIMUM_WAGE_2026);
    expect(getMinimumWageForDate("2026-12-31", "zlfn")).toBe(BORDER_MINIMUM_WAGE_2026);
    expect(getMinimumWageForDate("2027-01-01", "general")).toBe(GENERAL_MINIMUM_WAGE_2027);
    expect(getMinimumWageForDate("2027-01-01", "zlfn")).toBe(BORDER_MINIMUM_WAGE_2027);
  });

  it("uses 2026 cap on 2026-12-31 and 2027 cap on 2027-01-01 in liquidation", () => {
    const dec2026 = calculateLiquidation({
      dailySalary: 1000,
      startDate: "2023-06-01",
      endDate: "2026-12-31",
      pendingSalaryDays: 0,
    });
    const jan2027 = calculateLiquidation({
      dailySalary: 1000,
      startDate: "2023-06-01",
      endDate: "2027-01-01",
      pendingSalaryDays: 0,
    });
    const seniority2026 = dec2026.items[2].amount;
    const seniority2027 = jan2027.items[2].amount;

    expect(seniority2026).toBeCloseTo(GENERAL_MINIMUM_WAGE_2026 * 2 * 12 * 3, 2);
    expect(seniority2027).toBeCloseTo(GENERAL_MINIMUM_WAGE_2027 * 2 * 12 * 3, 2);
    expect(seniority2027 - seniority2026).toBeCloseTo(2381.76, 2);
  });

  it("applies ZLFN minimum wage cap by year and preserves manual overrides", () => {
    const zlfn2026 = calculateLiquidation({
      dailySalary: 1000,
      startDate: "2023-06-01",
      endDate: "2026-12-31",
      minimumWageZone: "zlfn",
    });
    const zlfn2027 = calculateLiquidation({
      dailySalary: 1000,
      startDate: "2023-06-01",
      endDate: "2027-01-01",
      minimumWageZone: "zlfn",
    });
    const manualOverride = calculateLiquidation({
      dailySalary: 1000,
      startDate: "2023-06-01",
      endDate: "2027-01-01",
      minimumWageZone: "general",
      minimumWage: 400,
    });

    expect(zlfn2026.items[2].amount).toBeCloseTo(BORDER_MINIMUM_WAGE_2026 * 2 * 12 * 3, 2);
    expect(zlfn2027.items[2].amount).toBeCloseTo(BORDER_MINIMUM_WAGE_2027 * 2 * 12 * 3, 2);
    expect(manualOverride.items[2].amount).toBeCloseTo(400 * 2 * 12 * 3, 2);
  });
});
