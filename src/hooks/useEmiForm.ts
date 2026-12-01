import { useCallback, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { EmiInput, Preset, TenureUnit } from "../types";
import { calculateEmi, DEFAULT_INPUT, EMI_LIMITS } from "../utils/emi";
import { generateAmortizationSchedule } from "../utils/amortization";
import { formatNumberIN } from "../utils/currency";

export const emiFormSchema = z.object({
  loanAmount: z
    .number({ invalid_type_error: "Enter a loan amount" })
    .min(EMI_LIMITS.principal.min, "Minimum loan amount is ₹1,000")
    .max(EMI_LIMITS.principal.max, "Maximum loan amount is ₹10 crore"),
  annualRate: z
    .number({ invalid_type_error: "Enter an interest rate" })
    .min(EMI_LIMITS.annualRate.min, "Interest rate cannot be negative")
    .max(EMI_LIMITS.annualRate.max, "Interest rate cannot exceed 36%"),
  tenureMonths: z
    .number({ invalid_type_error: "Enter a tenure" })
    .int("Use whole months")
    .min(EMI_LIMITS.tenureMonths.min, "Minimum tenure is 1 month")
    .max(EMI_LIMITS.tenureMonths.max, "Maximum tenure is 360 months (30 years)"),
});

export type EmiFormValues = z.infer<typeof emiFormSchema>;

type FieldName = keyof EmiFormValues;
type TouchedState = Record<FieldName, boolean>;

const UNTOUCHED: TouchedState = {
  loanAmount: false,
  annualRate: false,
  tenureMonths: false,
};

const toFormValues = (input: EmiInput): EmiFormValues => ({
  loanAmount: input.principal,
  annualRate: input.annualRate,
  tenureMonths: input.tenureMonths,
});

const toEmiInput = (values: EmiFormValues): EmiInput => ({
  principal: values.loanAmount,
  annualRate: values.annualRate,
  tenureMonths: values.tenureMonths,
});

export function useEmiForm() {
  const form = useForm<EmiFormValues>({
    defaultValues: toFormValues(DEFAULT_INPUT),
    resolver: zodResolver(emiFormSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const values = useWatch({ control: form.control }) as EmiFormValues;
  const [unit, setUnit] = useState<TenureUnit>("months");
  const [touched, setTouched] = useState<TouchedState>(UNTOUCHED);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const lastValidRef = useRef<EmiInput>(DEFAULT_INPUT);

  const parsed = emiFormSchema.safeParse(values);
  const validInput = parsed.success ? toEmiInput(parsed.data) : null;
  if (validInput) lastValidRef.current = validInput;
  const activeInput = validInput ?? lastValidRef.current;
  const isStale = validInput === null;

  const result = useMemo(
    () => calculateEmi(activeInput),
    [activeInput.principal, activeInput.annualRate, activeInput.tenureMonths],
  );
  const schedule = useMemo(
    () => generateAmortizationSchedule(activeInput),
    [activeInput.principal, activeInput.annualRate, activeInput.tenureMonths],
  );

  const markTouched = useCallback(
    (field: FieldName) => {
      setTouched((current) =>
        current[field] ? current : { ...current, [field]: true },
      );
      void form.trigger(field);
    },
    [form],
  );

  const setLoanAmount = useCallback(
    (amount: number) => {
      setActivePresetId(null);
      form.setValue("loanAmount", amount, {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [form],
  );

  const setAnnualRate = useCallback(
    (rate: number) => {
      setActivePresetId(null);
      form.setValue("annualRate", Math.round(rate * 10) / 10, {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [form],
  );

  const setTenureMonths = useCallback(
    (months: number) => {
      setActivePresetId(null);
      form.setValue("tenureMonths", Math.round(months), {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [form],
  );

  const setTenureFromDisplay = useCallback(
    (displayValue: number) => {
      const months =
        unit === "years" ? Math.round(displayValue * 12) : Math.round(displayValue);
      setTenureMonths(months);
    },
    [setTenureMonths, unit],
  );

  const setTenureFromSlider = useCallback(
    (sliderValue: number) => {
      const months =
        unit === "years" ? Math.round(sliderValue * 12) : Math.round(sliderValue);
      setTenureMonths(months);
    },
    [setTenureMonths, unit],
  );

  const applyPreset = useCallback(
    (preset: Preset) => {
      form.reset(toFormValues(preset.input));
      setUnit("months");
      setActivePresetId(preset.id);
      setTouched(UNTOUCHED);
    },
    [form],
  );

  const loadInput = useCallback(
    (input: EmiInput) => {
      form.reset(toFormValues(input));
      setUnit("months");
      setActivePresetId(null);
      setTouched(UNTOUCHED);
    },
    [form],
  );

  const reset = useCallback(() => {
    form.reset(toFormValues(DEFAULT_INPUT));
    setUnit("months");
    setActivePresetId(null);
    setTouched(UNTOUCHED);
  }, [form]);

  const errors = {
    loanAmount: touched.loanAmount
      ? form.formState.errors.loanAmount?.message
      : undefined,
    annualRate: touched.annualRate
      ? form.formState.errors.annualRate?.message
      : undefined,
    tenureMonths: touched.tenureMonths
      ? form.formState.errors.tenureMonths?.message
      : undefined,
  };

  const tenureDisplayValue =
    unit === "years" ? values.tenureMonths / 12 : values.tenureMonths;

  return {
    values,
    unit,
    setUnit,
    result,
    schedule,
    activeInput,
    isStale,
    errors,
    markTouched,
    setLoanAmount,
    setAnnualRate,
    setTenureMonths,
    setTenureFromDisplay,
    setTenureFromSlider,
    tenureDisplayValue,
    activePresetId,
    applyPreset,
    loadInput,
    reset,
    formatTenureMonths: formatNumberIN,
  };
}
