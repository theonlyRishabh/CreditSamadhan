import type { EmiInput, EmiResult, SavedCalculation } from "../types";
import { isValidEmiInput } from "./emi";

export const SAVED_CALCULATIONS_KEY = "emi-studio-calculations";
export const THEME_KEY = "emi-studio-theme";
const MAX_SAVED = 8;

function isSavedCalculation(value: unknown): value is SavedCalculation {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<SavedCalculation>;
  return (
    typeof item.id === "string" &&
    typeof item.createdAt === "string" &&
    typeof item.label === "string" &&
    typeof item.emi === "number" &&
    typeof item.totalInterest === "number" &&
    typeof item.totalPayment === "number" &&
    !!item.input &&
    isValidEmiInput(item.input as EmiInput)
  );
}

export function loadSavedCalculations(): SavedCalculation[] {
  try {
    const raw = localStorage.getItem(SAVED_CALCULATIONS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSavedCalculation).slice(0, MAX_SAVED);
  } catch {
    return [];
  }
}

function persist(items: SavedCalculation[]): void {
  try {
    localStorage.setItem(SAVED_CALCULATIONS_KEY, JSON.stringify(items));
  } catch {
    // Storage can be unavailable (private mode, quota). The UI remains usable.
  }
}

export function createSavedCalculation(
  input: EmiInput,
  result: EmiResult,
  label: string,
): SavedCalculation {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    createdAt: new Date().toISOString(),
    label,
    input: { ...input },
    emi: result.emi,
    totalInterest: result.totalInterest,
    totalPayment: result.totalPayment,
  };
}

export function addSavedCalculation(
  items: SavedCalculation[],
  next: SavedCalculation,
): SavedCalculation[] {
  const deduped = items.filter(
    (item) =>
      !(
        item.input.principal === next.input.principal &&
        item.input.annualRate === next.input.annualRate &&
        item.input.tenureMonths === next.input.tenureMonths
      ),
  );
  const updated = [next, ...deduped].slice(0, MAX_SAVED);
  persist(updated);
  return updated;
}

export function removeSavedCalculation(
  items: SavedCalculation[],
  id: string,
): SavedCalculation[] {
  const updated = items.filter((item) => item.id !== id);
  persist(updated);
  return updated;
}

export function clearSavedCalculations(): SavedCalculation[] {
  persist([]);
  return [];
}

export function saveTheme(theme: "light" | "dark"): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Theme still applies for the current session.
  }
}
