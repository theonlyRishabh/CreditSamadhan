import { describe, expect, it } from "vitest";
import {
  formatINR,
  formatINRCompact,
  formatINRPrecise,
  formatNumberIN,
  formatPercent,
  formatTenure,
  formatYearsFromMonths,
  parseAmountInput,
  parseDecimalInput,
} from "../utils/currency";

describe("currency formatting", () => {
  it("formats Indian rupee grouping", () => {
    expect(formatINR(12_50_000)).toBe("₹12,50,000");
    expect(formatINR(20516.53)).toBe("₹20,517");
    expect(formatINRPrecise(20516.53)).toBe("₹20,516.53");
    expect(formatNumberIN(1_00_00_000)).toBe("1,00,00,000");
  });

  it("formats compact Indian units", () => {
    expect(formatINRCompact(10_00_000)).toBe("₹10L");
    expect(formatINRCompact(1_00_00_000)).toBe("₹1Cr");
    expect(formatINRCompact(1_000)).toBe("₹1k");
    expect(formatINRCompact(2_30_992)).toBe("₹2.31L");
  });

  it("formats percentages without trailing zeroes", () => {
    expect(formatPercent(8.5, 1)).toBe("8.5%");
    expect(formatPercent(18.8, 1)).toBe("18.8%");
    expect(formatPercent(23.1, 2)).toBe("23.1%");
  });

  it("formats tenure in months and years", () => {
    expect(formatTenure(1)).toBe("1 month");
    expect(formatTenure(60)).toBe("5 years");
    expect(formatTenure(66)).toBe("5 years 6 months");
    expect(formatTenure(66, "short")).toBe("5 yrs 6 mo");
    expect(formatYearsFromMonths(66)).toBe("5.5");
    expect(formatYearsFromMonths(60)).toBe("5");
  });

  it("parses user-entered amounts and decimals", () => {
    expect(parseAmountInput("₹10,00,000")).toBe(10_00_000);
    expect(parseAmountInput("")).toBeNaN();
    expect(parseDecimalInput("8.5")).toBe(8.5);
    expect(parseDecimalInput("8.")).toBe(8);
    expect(parseDecimalInput("")).toBeNaN();
  });

  it("never renders NaN for invalid values", () => {
    expect(formatINR(Number.NaN)).toBe("—");
    expect(formatINRCompact(Number.POSITIVE_INFINITY)).toBe("—");
    expect(formatPercent(Number.NaN)).toBe("—");
  });
});
