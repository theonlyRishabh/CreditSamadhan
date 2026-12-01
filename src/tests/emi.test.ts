import { describe, expect, it } from "vitest";
import { calculateEmi, isValidEmiInput } from "../utils/emi";

describe("calculateEmi", () => {
  it("calculates a standard reducing-balance EMI", () => {
    const result = calculateEmi({
      principal: 10_00_000,
      annualRate: 8.5,
      tenureMonths: 60,
    });

    expect(result).not.toBeNull();
    expect(result?.emi).toBe(20516.53);
    expect(result?.principal).toBe(10_00_000);
    expect(result?.totalInterest).toBe(230991.8);
    expect(result?.totalPayment).toBe(1230991.8);
    expect(result?.interestPercentage).toBe(23.1);
  });

  it("splits the principal evenly for zero-interest loans", () => {
    const result = calculateEmi({
      principal: 1_00_000,
      annualRate: 0,
      tenureMonths: 10,
    });

    expect(result?.emi).toBe(10000);
    expect(result?.totalInterest).toBe(0);
    expect(result?.totalPayment).toBe(1_00_000);
    expect(result?.interestPercentage).toBe(0);
  });

  it("handles the minimum loan amount and a one-month tenure", () => {
    const result = calculateEmi({
      principal: 1_000,
      annualRate: 0,
      tenureMonths: 1,
    });

    expect(result?.emi).toBe(1000);
    expect(result?.totalPayment).toBe(1000);
    expect(result?.totalInterest).toBe(0);
  });

  it("calculates a one-month interest-bearing loan", () => {
    const result = calculateEmi({
      principal: 1_00_000,
      annualRate: 12,
      tenureMonths: 1,
    });

    expect(result?.emi).toBe(101000);
    expect(result?.totalInterest).toBe(1000);
    expect(result?.totalPayment).toBe(101000);
  });

  it("handles the maximum loan amount and a 30-year tenure", () => {
    const result = calculateEmi({
      principal: 10_00_00_000,
      annualRate: 36,
      tenureMonths: 360,
    });

    expect(result).not.toBeNull();
    expect(Number.isFinite(result?.emi)).toBe(true);
    expect(result?.emi).toBeGreaterThan(0);
    expect(result?.totalPayment).toBeGreaterThan(result?.principal ?? 0);
  });

  it("supports decimal interest rates", () => {
    const result = calculateEmi({
      principal: 10_00_000,
      annualRate: 8.5,
      tenureMonths: 60,
    });
    const nearby = calculateEmi({
      principal: 10_00_000,
      annualRate: 8.6,
      tenureMonths: 60,
    });

    expect(result?.emi).toBeLessThan(nearby?.emi ?? 0);
  });

  it("keeps principal + interest equal to total payment", () => {
    const result = calculateEmi({
      principal: 12_34_567,
      annualRate: 7.35,
      tenureMonths: 173,
    });

    expect(result).not.toBeNull();
    expect(result!.principal + result!.totalInterest).toBeCloseTo(
      result!.totalPayment,
      2,
    );
  });

  it.each([
    [{ principal: Number.NaN, annualRate: 8.5, tenureMonths: 60 }],
    [{ principal: 999, annualRate: 8.5, tenureMonths: 60 }],
    [{ principal: 10_00_00_001, annualRate: 8.5, tenureMonths: 60 }],
    [{ principal: 10_00_000, annualRate: -1, tenureMonths: 60 }],
    [{ principal: 10_00_000, annualRate: 37, tenureMonths: 60 }],
    [{ principal: 10_00_000, annualRate: 8.5, tenureMonths: 0 }],
    [{ principal: 10_00_000, annualRate: 8.5, tenureMonths: 361 }],
    [{ principal: 10_00_000, annualRate: 8.5, tenureMonths: 12.5 }],
    [{ principal: Number.POSITIVE_INFINITY, annualRate: 8.5, tenureMonths: 60 }],
  ])("rejects invalid input %#", (input) => {
    expect(isValidEmiInput(input)).toBe(false);
    expect(calculateEmi(input)).toBeNull();
  });
});
