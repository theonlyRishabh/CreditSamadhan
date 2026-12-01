import type { EmiInput, EmiResult } from "../types";

export const EMI_LIMITS = {
  principal: { min: 1_000, max: 10_00_00_000, step: 1_000 },
  annualRate: { min: 0, max: 36, step: 0.1 },
  tenureMonths: { min: 1, max: 360, step: 1 },
} as const;

export const DEFAULT_INPUT: EmiInput = {
  principal: 10_00_000,
  annualRate: 8.5,
  tenureMonths: 60,
};

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function isValidEmiInput(input: EmiInput): boolean {
  const { principal, annualRate, tenureMonths } = input;
  return (
    Number.isFinite(principal) &&
    Number.isFinite(annualRate) &&
    Number.isFinite(tenureMonths) &&
    principal >= EMI_LIMITS.principal.min &&
    principal <= EMI_LIMITS.principal.max &&
    annualRate >= EMI_LIMITS.annualRate.min &&
    annualRate <= EMI_LIMITS.annualRate.max &&
    Number.isInteger(tenureMonths) &&
    tenureMonths >= EMI_LIMITS.tenureMonths.min &&
    tenureMonths <= EMI_LIMITS.tenureMonths.max
  );
}

/**
 * Standard reducing-balance EMI:
 *   EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
 * where R is the monthly rate and N the number of instalments.
 * Zero-interest loans are split evenly across the tenure.
 */
export function calculateEmi(input: EmiInput): EmiResult | null {
  if (!isValidEmiInput(input)) return null;

  const { principal, annualRate, tenureMonths } = input;
  const monthlyRate = annualRate / 12 / 100;

  let emi: number;
  if (monthlyRate === 0) {
    emi = round2(principal / tenureMonths);
  } else {
    const growth = Math.pow(1 + monthlyRate, tenureMonths);
    emi = round2((principal * monthlyRate * growth) / (growth - 1));
  }

  if (!Number.isFinite(emi) || emi <= 0) return null;

  const totalPayment =
    monthlyRate === 0 ? round2(principal) : round2(emi * tenureMonths);
  const totalInterest = round2(Math.max(0, totalPayment - principal));
  const interestRatio = principal > 0 ? totalInterest / principal : 0;

  return {
    emi,
    principal: round2(principal),
    totalInterest,
    totalPayment,
    interestRatio,
    interestPercentage: round2(interestRatio * 100),
    annualRate,
    tenureMonths,
  };
}
