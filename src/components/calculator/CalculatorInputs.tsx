import {
  AlertCircle,
  CarFront,
  House,
  Lock,
  RotateCcw,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useCalculator } from "../../context/CalculatorContext";
import { useToast } from "../../context/ToastContext";
import { PRESETS } from "../../data/presets";
import { RangeSlider } from "../ui/RangeSlider";
import { NumberField } from "../ui/NumberField";
import { SegmentedControl } from "../ui/SegmentedControl";
import { IconButton } from "../ui/IconButton";
import {
  formatINRCompact,
  formatNumberIN,
  formatTenure,
  formatYearsFromMonths,
  parseAmountInput,
  parseDecimalInput,
} from "../../utils/currency";
import { EMI_LIMITS } from "../../utils/emi";
import { cn } from "../../utils/cn";

const presetIcons: Record<string, LucideIcon> = {
  personal: UserRound,
  home: House,
  car: CarFront,
};

function FieldFooter({
  id,
  error,
  helper,
  trailing,
}: {
  id: string;
  error?: string;
  helper: string;
  trailing?: string;
}) {
  return (
    <div className="mt-2 flex min-h-[18px] items-start justify-between gap-3 text-[11px] leading-4">
      <span
        id={id}
        role={error ? "alert" : undefined}
        className={cn(
          "inline-flex items-start gap-1",
          error ? "text-negative" : "text-muted",
        )}
      >
        {error ? (
          <AlertCircle className="mt-[1px] h-3 w-3 shrink-0" aria-hidden="true" />
        ) : null}
        {error ?? helper}
      </span>
      {!error && trailing ? (
        <span className="shrink-0 text-muted numeric">{trailing}</span>
      ) : null}
    </div>
  );
}

function parseInteger(raw: string): number {
  const digits = raw.replace(/[^\d]/g, "");
  return digits === "" ? Number.NaN : Number(digits);
}

export function CalculatorInputs() {
  const {
    values,
    unit,
    setUnit,
    errors,
    markTouched,
    setLoanAmount,
    setAnnualRate,
    setTenureFromDisplay,
    setTenureFromSlider,
    tenureDisplayValue,
    reset,
  } = useCalculator();
  const toast = useToast();

  const handleReset = () => {
    reset();
    toast.info("Calculator reset", "Back to the default ₹10L scenario.");
  };

  return (
    <div className="surface-card p-5 sm:p-6 lg:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
            Loan details
          </h3>
          <p className="mt-1 text-[12px] text-muted">
            Every change recalculates instantly.
          </p>
        </div>
        <IconButton label="Reset calculator" onClick={handleReset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </IconButton>
      </div>

      <div className="mt-7 space-y-6">
        <div>
          <div className="mb-2.5 flex items-end justify-between gap-3">
            <label
              htmlFor="loan-amount"
              className="text-[12px] font-semibold tracking-[-0.01em] text-ink"
            >
              Loan amount
            </label>
            <span className="text-[10.5px] text-muted">INR</span>
          </div>
          <NumberField
            id="loan-amount"
            value={values.loanAmount}
            onValueChange={setLoanAmount}
            onBlurValue={() => markTouched("loanAmount")}
            format={(value) => (Number.isFinite(value) ? formatNumberIN(value) : "")}
            parse={parseAmountInput}
            prefix="₹"
            liveFormat
            invalid={Boolean(errors.loanAmount)}
            describedBy="loan-amount-message"
            inputMode="numeric"
            placeholder="10,00,000"
          />
          <FieldFooter
            id="loan-amount-message"
            error={errors.loanAmount}
            helper="In Indian rupees"
            trailing={
              Number.isFinite(values.loanAmount) && values.loanAmount > 0
                ? formatINRCompact(values.loanAmount)
                : undefined
            }
          />
          <RangeSlider
            id="loan-amount-slider"
            value={values.loanAmount}
            min={EMI_LIMITS.principal.min}
            max={EMI_LIMITS.principal.max}
            step={EMI_LIMITS.principal.step}
            onChange={setLoanAmount}
            formatValue={formatINRCompact}
            minLabel="₹1,000"
            maxLabel="₹10 crore"
            ariaLabel="Loan amount slider"
          />
        </div>

        <div className="h-px bg-line/70" aria-hidden="true" />

        <div>
          <div className="mb-2.5 flex items-end justify-between gap-3">
            <label
              htmlFor="annual-rate"
              className="text-[12px] font-semibold tracking-[-0.01em] text-ink"
            >
              Annual interest rate
            </label>
            <span className="text-[10.5px] text-muted">p.a.</span>
          </div>
          <NumberField
            id="annual-rate"
            value={values.annualRate}
            onValueChange={setAnnualRate}
            onBlurValue={() => markTouched("annualRate")}
            format={(value) => (Number.isFinite(value) ? String(value) : "")}
            parse={parseDecimalInput}
            suffix="%"
            invalid={Boolean(errors.annualRate)}
            describedBy="annual-rate-message"
            inputMode="decimal"
            placeholder="8.5"
          />
          <FieldFooter
            id="annual-rate-message"
            error={errors.annualRate}
            helper="Reducing balance rate"
            trailing={
              Number.isFinite(values.annualRate) ? `${values.annualRate}%` : undefined
            }
          />
          <RangeSlider
            id="annual-rate-slider"
            value={values.annualRate}
            min={EMI_LIMITS.annualRate.min}
            max={EMI_LIMITS.annualRate.max}
            step={EMI_LIMITS.annualRate.step}
            onChange={setAnnualRate}
            formatValue={(value) => `${value.toFixed(1)}%`}
            minLabel="0%"
            maxLabel="36%"
            ariaLabel="Annual interest rate slider"
          />
        </div>

        <div className="h-px bg-line/70" aria-hidden="true" />

        <div>
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <label
              htmlFor="tenure"
              className="text-[12px] font-semibold tracking-[-0.01em] text-ink"
            >
              Loan tenure
            </label>
            <SegmentedControl
              options={[
                { value: "months", label: "Months" },
                { value: "years", label: "Years" },
              ]}
              value={unit}
              onChange={setUnit}
              ariaLabel="Tenure unit"
            />
          </div>
          <NumberField
            id="tenure"
            value={tenureDisplayValue}
            onValueChange={setTenureFromDisplay}
            onBlurValue={() => markTouched("tenureMonths")}
            format={(value) =>
              unit === "years"
                ? formatYearsFromMonths(value * 12)
                : Number.isFinite(value)
                  ? formatNumberIN(value)
                  : ""
            }
            parse={unit === "years" ? parseDecimalInput : parseInteger}
            suffix={unit === "years" ? "years" : "months"}
            invalid={Boolean(errors.tenureMonths)}
            describedBy="tenure-message"
            inputMode={unit === "years" ? "decimal" : "numeric"}
            placeholder={unit === "years" ? "5" : "60"}
          />
          <FieldFooter
            id="tenure-message"
            error={errors.tenureMonths}
            helper="1 month – 30 years"
            trailing={
              Number.isFinite(values.tenureMonths) && values.tenureMonths > 0
                ? `= ${formatTenure(values.tenureMonths)}`
                : undefined
            }
          />
          <RangeSlider
            id="tenure-slider"
            value={unit === "years" ? tenureDisplayValue : values.tenureMonths}
            min={1}
            max={unit === "years" ? 30 : 360}
            step={1}
            onChange={setTenureFromSlider}
            formatValue={(value) =>
              unit === "years" ? `${Math.round(value)} yrs` : `${Math.round(value)} mo`
            }
            minLabel={unit === "years" ? "1 yr" : "1 mo"}
            maxLabel={unit === "years" ? "30 yrs" : "360 mo"}
            ariaLabel="Loan tenure slider"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 border-t border-line/70 pt-4 text-[11px] leading-4 text-muted">
        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Calculations run locally — nothing is sent anywhere.
      </div>
    </div>
  );
}

export function PresetSelector() {
  const { activePresetId, applyPreset } = useCalculator();

  return (
    <div className="w-full md:w-auto">
      <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
        Try a scenario
      </p>
      <div
        role="group"
        aria-label="Loan presets"
        className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-surface p-1 shadow-sm md:flex"
      >
        {PRESETS.map((preset) => {
          const Icon = presetIcons[preset.id] ?? UserRound;
          const active = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              aria-pressed={active}
              title={preset.description}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]",
                active
                  ? "border-accent/25 bg-accent-soft text-accent-strong dark:border-accent/20 dark:text-accent"
                  : "border-transparent text-muted hover:bg-elevated hover:text-ink",
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {preset.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
