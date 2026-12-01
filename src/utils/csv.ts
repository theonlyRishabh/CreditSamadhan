import type { AmortizationRow, EmiInput } from "../types";

const CSV_HEADERS = [
  "Month",
  "Opening Balance",
  "EMI",
  "Principal Paid",
  "Interest Paid",
  "Remaining Balance",
] as const;

function toFixed2(value: number): string {
  return Number.isFinite(value) ? value.toFixed(2) : "0.00";
}

export function generateScheduleCsv(schedule: AmortizationRow[]): string {
  const rows = schedule.map((row) =>
    [
      row.month,
      toFixed2(row.openingBalance),
      toFixed2(row.emi),
      toFixed2(row.principalPaid),
      toFixed2(row.interestPaid),
      toFixed2(row.closingBalance),
    ].join(","),
  );

  return [CSV_HEADERS.join(","), ...rows].join("\n");
}

export function buildCsvFilename(input: EmiInput): string {
  const lakhs = (input.principal / 1_00_000).toFixed(1).replace(/\.0$/, "");
  return `emi-studio-schedule-${lakhs}L-${input.annualRate}pct-${input.tenureMonths}mo.csv`;
}

export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
