import type { AmortizationRow, EmiInput } from "../types";
import { calculateEmi, isValidEmiInput, round2 } from "./emi";

/**
 * Builds a reducing-balance amortization schedule. The final instalment is
 * adjusted so the closing balance lands exactly on zero.
 */
export function generateAmortizationSchedule(
  input: EmiInput,
): AmortizationRow[] {
  if (!isValidEmiInput(input)) return [];

  const result = calculateEmi(input);
  if (!result) return [];

  const { principal, annualRate, tenureMonths } = input;
  const monthlyRate = annualRate / 12 / 100;
  const schedule: AmortizationRow[] = [];
  let balance = principal;

  for (let month = 1; month <= tenureMonths; month += 1) {
    const openingBalance = round2(balance);
    const interestPaid = round2(openingBalance * monthlyRate);
    let principalPaid = round2(result.emi - interestPaid);
    let emi = result.emi;
    let closingBalance = round2(openingBalance - principalPaid);

    const isFinalMonth = month === tenureMonths;
    if (isFinalMonth || principalPaid >= openingBalance || closingBalance <= 0) {
      principalPaid = openingBalance;
      emi = round2(principalPaid + interestPaid);
      closingBalance = 0;
    }

    schedule.push({
      month,
      openingBalance,
      emi,
      principalPaid: round2(principalPaid),
      interestPaid,
      closingBalance,
    });

    balance = closingBalance;
  }

  return schedule;
}
