import { useCallback, useState } from "react";
import type { EmiInput, EmiResult, SavedCalculation } from "../types";
import {
  addSavedCalculation,
  clearSavedCalculations,
  createSavedCalculation,
  loadSavedCalculations,
  removeSavedCalculation,
} from "../utils/storage";

export function useSavedCalculations() {
  const [saved, setSaved] = useState<SavedCalculation[]>(() => loadSavedCalculations());

  const save = useCallback(
    (input: EmiInput, result: EmiResult, label: string): SavedCalculation => {
      const entry = createSavedCalculation(input, result, label);
      setSaved((current) => addSavedCalculation(current, entry));
      return entry;
    },
    [],
  );

  const remove = useCallback((id: string) => {
    setSaved((current) => removeSavedCalculation(current, id));
  }, []);

  const clear = useCallback(() => {
    setSaved(clearSavedCalculations());
  }, []);

  return { saved, save, remove, clear };
}
