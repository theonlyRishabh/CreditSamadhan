import { describe, expect, it } from "vitest";
import { generateAmortizationSchedule } from "../utils/amortization";
import { calculateEmi } from "../utils/emi";

describe("generateAmortizationSchedule", () => {
  it("produces one row per instalment and closes at zero", () => {
    const input = { principal: 10_00_000, annualRate: 8.5, tenureMonths: 60 };
    const schedule = generateAmortizationSchedule(input);

    expect(schedule).toHaveLength(60);
    expect(schedule[0].openingBalance).toBe(10_00_000);
    expect(schedule[0].interestPaid).toBe(7083.33);
    expect(schedule[59].closingBalance).toBe(0);
    expect(schedule.every((row) => row.closingBalance >= 0)).toBe(true);
  });

  it("sums principal paid back to the original principal", () => {
    const input = { principal: 12_34_567, annualRate: 7.35, tenureMonths: 173 };
    const schedule = generateAmortizationSchedule(input);
    const principalPaid = schedule.reduce((sum, row) => sum + row.principalPaid, 0);

    expect(principalPaid).toBeCloseTo(input.principal, 2);
  });

  it("keeps the balance strictly non-increasing", () => {
    const schedule = generateAmortizationSchedule({
      principal: 50_00_000,
      annualRate: 8.4,
      tenureMonths: 240,
    });

    for (let index = 1; index < schedule.length; index += 1) {
      expect(schedule[index].closingBalance).toBeLessThanOrEqual(
        schedule[index - 1].closingBalance,
      );
      expect(schedule[index].openingBalance).toBe(schedule[index - 1].closingBalance);
    }
  });

  it("matches total interest within rounding tolerance", () => {
    const input = { principal: 10_00_000, annualRate: 8.5, tenureMonths: 60 };
    const result = calculateEmi(input)!;
    const schedule = generateAmortizationSchedule(input);
    const totalInterest = schedule.reduce((sum, row) => sum + row.interestPaid, 0);

    expect(totalInterest).toBeCloseTo(result.totalInterest, 0);
  });

  it("handles zero-interest schedules without NaN", () => {
    const schedule = generateAmortizationSchedule({
      principal: 1_00_000,
      annualRate: 0,
      tenureMonths: 7,
    });

    expect(schedule).toHaveLength(7);
    expect(schedule.every((row) => row.interestPaid === 0)).toBe(true);
    expect(schedule.reduce((sum, row) => sum + row.principalPaid, 0)).toBeCloseTo(
      1_00_000,
      2,
    );
    expect(schedule[6].closingBalance).toBe(0);
  });

  it("handles a single-month schedule", () => {
    const schedule = generateAmortizationSchedule({
      principal: 1_00_000,
      annualRate: 12,
      tenureMonths: 1,
    });

    expect(schedule).toHaveLength(1);
    expect(schedule[0]).toMatchObject({
      month: 1,
      openingBalance: 1_00_000,
      emi: 1_01_000,
      principalPaid: 1_00_000,
      interestPaid: 1_000,
      closingBalance: 0,
    });
  });

  it("returns an empty schedule for invalid input", () => {
    expect(
      generateAmortizationSchedule({
        principal: 0,
        annualRate: 8.5,
        tenureMonths: 60,
      }),
    ).toEqual([]);
  });
});
