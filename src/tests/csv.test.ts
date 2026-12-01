import { describe, expect, it } from "vitest";
import { buildCsvFilename, generateScheduleCsv } from "../utils/csv";
import { generateAmortizationSchedule } from "../utils/amortization";

describe("generateScheduleCsv", () => {
  it("includes headers and one row per instalment", () => {
    const schedule = generateAmortizationSchedule({
      principal: 10_00_000,
      annualRate: 8.5,
      tenureMonths: 60,
    });
    const csv = generateScheduleCsv(schedule);
    const lines = csv.split("\n");

    expect(lines[0]).toBe(
      "Month,Opening Balance,EMI,Principal Paid,Interest Paid,Remaining Balance",
    );
    expect(lines).toHaveLength(61);
    expect(lines[1]).toBe("1,1000000.00,20516.53,13433.20,7083.33,986566.80");
    expect(csv).not.toMatch(/NaN|Infinity/);
  });

  it("exports accurate final row values", () => {
    const schedule = generateAmortizationSchedule({
      principal: 5_00_000,
      annualRate: 0,
      tenureMonths: 3,
    });
    const lines = generateScheduleCsv(schedule).split("\n");

    expect(lines[lines.length - 1].endsWith(",0.00")).toBe(true);
  });

  it("builds a readable filename", () => {
    expect(
      buildCsvFilename({ principal: 10_00_000, annualRate: 8.5, tenureMonths: 60 }),
    ).toBe("emi-studio-schedule-10L-8.5pct-60mo.csv");
  });
});
