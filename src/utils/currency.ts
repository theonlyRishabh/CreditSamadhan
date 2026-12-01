const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const inrPreciseFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
});

export function formatINR(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return inrFormatter.format(Math.round(value));
}

export function formatINRPrecise(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return inrPreciseFormatter.format(value);
}

export function formatNumberIN(value: number): string {
  if (!Number.isFinite(value)) return "";
  return numberFormatter.format(value);
}

function trimDecimal(value: number): string {
  return value
    .toFixed(2)
    .replace(/\.00$/, "")
    .replace(/(\.\d)0$/, "$1");
}

export function formatINRCompact(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= 1_00_00_000) return `${sign}₹${trimDecimal(abs / 1_00_00_000)}Cr`;
  if (abs >= 1_00_000) return `${sign}₹${trimDecimal(abs / 1_00_000)}L`;
  if (abs >= 1_000) return `${sign}₹${trimDecimal(abs / 1_000)}k`;
  return `${sign}₹${trimDecimal(abs)}`;
}

export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return "—";
  const fixed = value
    .toFixed(decimals)
    .replace(/\.0+$/, "")
    .replace(/(\.\d*?)0+$/, "$1");
  return `${fixed}%`;
}

export function formatTenure(
  months: number,
  style: "long" | "short" = "long",
): string {
  if (!Number.isFinite(months) || months <= 0) return "—";
  const rounded = Math.round(months);
  const years = Math.floor(rounded / 12);
  const remainingMonths = rounded % 12;
  const yearLabel =
    style === "long" ? `year${years === 1 ? "" : "s"}` : "yrs";
  const monthLabel =
    style === "long" ? `month${remainingMonths === 1 ? "" : "s"}` : "mo";

  if (years === 0) return `${remainingMonths} ${monthLabel}`;
  if (remainingMonths === 0) return `${years} ${yearLabel}`;
  return `${years} ${yearLabel} ${remainingMonths} ${monthLabel}`;
}

export function formatYearsFromMonths(months: number): string {
  const years = months / 12;
  return years
    .toFixed(1)
    .replace(/\.0$/, "");
}

export function parseAmountInput(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, "");
  if (cleaned === "") return Number.NaN;
  const value = Number.parseFloat(cleaned);
  return Number.isFinite(value) ? value : Number.NaN;
}

export function parseDecimalInput(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, "");
  if (cleaned === "" || cleaned === ".") return Number.NaN;
  const parts = cleaned.split(".");
  const normalized = parts.length > 1 ? `${parts[0]}.${parts.slice(1).join("")}` : parts[0];
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) ? value : Number.NaN;
}
