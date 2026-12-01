import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import type { SavedCalculation } from "../types";
import { useEmiForm } from "../hooks/useEmiForm";
import { useSavedCalculations } from "../hooks/useSavedCalculations";
import { useToast } from "./ToastContext";
import { PRESETS } from "../data/presets";
import { buildCalculationSummary, copyText, shareSummary } from "../utils/share";
import {
  buildCsvFilename,
  downloadCsv,
  generateScheduleCsv,
} from "../utils/csv";

type EmiFormApi = ReturnType<typeof useEmiForm>;
type SavedApi = ReturnType<typeof useSavedCalculations>;

interface CalculatorContextValue extends EmiFormApi {
  saved: SavedCalculation[];
  saveCurrent: () => void;
  loadSaved: (entry: SavedCalculation) => void;
  removeSaved: (id: string) => void;
  clearSaved: () => void;
  copySummary: () => Promise<void>;
  sharePlan: () => Promise<void>;
  downloadSchedule: () => void;
}

const CalculatorContext = createContext<CalculatorContextValue | null>(null);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  const calculator = useEmiForm();
  const savedApi: SavedApi = useSavedCalculations();
  const toast = useToast();

  const activePresetName = PRESETS.find(
    (preset) => preset.id === calculator.activePresetId,
  )?.name;

  const saveCurrent = useCallback(() => {
    if (!calculator.result) return;
    savedApi.save(
      calculator.activeInput,
      calculator.result,
      activePresetName ? `${activePresetName} loan` : "Custom plan",
    );
    toast.success(
      "Plan saved",
      "Find it under Recent calculations, stored only on this device.",
    );
  }, [calculator.result, calculator.activeInput, activePresetName, savedApi, toast]);

  const loadSaved = useCallback(
    (entry: SavedCalculation) => {
      calculator.loadInput(entry.input);
      toast.info(
        "Plan loaded",
        "The calculator has been populated with your saved values.",
      );
    },
    [calculator, toast],
  );

  const removeSaved = useCallback(
    (id: string) => {
      savedApi.remove(id);
      toast.info("Saved plan removed");
    },
    [savedApi, toast],
  );

  const clearSaved = useCallback(() => {
    savedApi.clear();
    toast.info("Recent calculations cleared");
  }, [savedApi, toast]);

  const copySummary = useCallback(async () => {
    if (!calculator.result) return;
    const text = buildCalculationSummary(calculator.activeInput, calculator.result);
    const copied = await copyText(text);
    if (copied) {
      toast.success("Summary copied", "Paste it anywhere to share your plan.");
    } else {
      toast.error("Couldn't copy", "Your browser blocked clipboard access.");
    }
  }, [calculator.result, calculator.activeInput, toast]);

  const sharePlan = useCallback(async () => {
    if (!calculator.result) return;
    const text = buildCalculationSummary(calculator.activeInput, calculator.result);
    const outcome = await shareSummary(text);
    if (outcome === "shared") {
      toast.success("Plan shared");
    } else if (outcome === "copied") {
      toast.success("Summary copied", "Sharing isn't available here, so we copied it.");
    } else if (outcome === "failed") {
      toast.error("Couldn't share", "Your browser blocked sharing and clipboard access.");
    }
  }, [calculator.result, calculator.activeInput, toast]);

  const downloadSchedule = useCallback(() => {
    if (calculator.schedule.length === 0) return;
    const csv = generateScheduleCsv(calculator.schedule);
    const filename = buildCsvFilename(calculator.activeInput);
    downloadCsv(filename, csv);
    toast.success("Schedule downloaded", filename);
  }, [calculator.schedule, calculator.activeInput, toast]);

  const value = useMemo<CalculatorContextValue>(
    () => ({
      ...calculator,
      saved: savedApi.saved,
      saveCurrent,
      loadSaved,
      removeSaved,
      clearSaved,
      copySummary,
      sharePlan,
      downloadSchedule,
    }),
    [
      calculator,
      savedApi.saved,
      saveCurrent,
      loadSaved,
      removeSaved,
      clearSaved,
      copySummary,
      sharePlan,
      downloadSchedule,
    ],
  );

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculator(): CalculatorContextValue {
  const context = useContext(CalculatorContext);
  if (!context) throw new Error("useCalculator must be used inside CalculatorProvider");
  return context;
}
