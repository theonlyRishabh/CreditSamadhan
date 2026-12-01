import type { EmiInput, EmiResult } from "../types";
import { formatINR, formatPercent, formatTenure } from "./currency";

export function buildCalculationSummary(
  input: EmiInput,
  result: EmiResult,
): string {
  return [
    "EMI Studio — Loan plan",
    "",
    `Loan amount: ${formatINR(input.principal)}`,
    `Interest rate: ${formatPercent(input.annualRate, 2)} per annum`,
    `Tenure: ${formatTenure(input.tenureMonths)}`,
    "",
    `Monthly EMI: ${formatINR(result.emi)}`,
    `Total interest: ${formatINR(result.totalInterest)}`,
    `Total payment: ${formatINR(result.totalPayment)}`,
    `Interest share: ${formatPercent(result.interestPercentage)} of the loan amount`,
    "",
    "Estimate only. Generated with EMI Studio.",
  ].join("\n");
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }
}

export async function shareSummary(
  text: string,
): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: "EMI Studio — Loan plan", text });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
    }
  }
  const copied = await copyText(text);
  return copied ? "copied" : "failed";
}
