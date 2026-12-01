import {
  BookmarkPlus,
  Copy,
  Share2,
} from "lucide-react";
import { useCalculator } from "../../context/CalculatorContext";
import { Button } from "../ui/Button";
import { AnimatedCurrency } from "../ui/AnimatedCurrency";
import { formatINR, formatPercent, formatTenure } from "../../utils/currency";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";

function MetricCard({
  label,
  value,
  helper,
  dotClassName,
}: {
  label: string;
  value: number;
  helper: string;
  dotClassName: string;
}) {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-xl border border-line bg-surface p-3 shadow-[0_1px_2px_hsl(var(--shadow)/0.03)] transition-colors duration-200 hover:border-muted/30 sm:flex sm:flex-col sm:items-stretch sm:p-4">
      <div className="flex min-w-0 items-center gap-1.5">
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClassName}`} aria-hidden="true" />
        <span className="truncate text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
          {label}
        </span>
      </div>
      <AnimatedCurrency
        value={value}
        className="row-span-2 justify-self-end whitespace-nowrap text-right text-[15px] font-semibold tracking-[-0.03em] text-ink sm:row-span-1 sm:mt-2 sm:justify-self-start sm:text-left sm:text-[16px]"
      />
      <p className="mt-0.5 text-[10.5px] leading-4 text-muted">{helper}</p>
    </div>
  );
}

export function ResultsPanel() {
  const {
    result,
    activeInput,
    errors,
    copySummary,
    sharePlan,
    saveCurrent,
  } = useCalculator();

  const hasVisibleError = Boolean(
    errors.loanAmount || errors.annualRate || errors.tenureMonths,
  );
  const debouncedEmi = useDebouncedValue(result?.emi ?? 0, 650);

  if (!result) {
    return (
      <div className="surface-card flex items-center justify-center p-10 text-sm text-muted">
        Enter valid loan details to see your plan.
      </div>
    );
  }

  const principalShare = (result.principal / result.totalPayment) * 100;
  const interestShare = (result.totalInterest / result.totalPayment) * 100;

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {hasVisibleError ? (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-amber/30 bg-amber-soft px-3 py-2 text-[11px] font-medium text-amber-strong dark:border-amber/25 dark:text-amber"
        >
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse-dot rounded-full bg-amber" aria-hidden="true" />
          Showing your last valid plan — check the highlighted input.
        </div>
      ) : null}

      <section className="emi-panel grain p-6 sm:p-7" aria-labelledby="emi-heading">
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <p
              id="emi-heading"
              className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/55"
            >
              Your monthly EMI
            </p>
            <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/65">
              Reducing balance
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <AnimatedCurrency
              value={result.emi}
              className="text-[42px] font-semibold leading-none tracking-[-0.045em] text-white sm:text-[50px]"
              ariaLabel={`Monthly EMI ${formatINR(result.emi)}`}
            />
            <span className="text-[12.5px] font-medium text-white/55">/ month</span>
          </div>

          <p className="mt-3 text-[12.5px] leading-5 text-white/60">
            for {formatTenure(activeInput.tenureMonths)} at{" "}
            {formatPercent(activeInput.annualRate, 2)} per annum
          </p>

          <div className="my-5 h-px bg-white/[0.09]" aria-hidden="true" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                Interest share
              </p>
              <p className="mt-1.5 text-[15.5px] font-semibold text-white numeric">
                {formatPercent(result.interestPercentage)}
                <span className="ml-1 text-[10.5px] font-medium text-white/55">of principal</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                Total repayment
              </p>
              <AnimatedCurrency
                value={result.totalPayment}
                className="mt-1.5 block text-[15.5px] font-semibold text-white"
              />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[10.5px] text-white/50">
            <span className="h-1 w-1 rounded-full bg-[#8B8CF8]" aria-hidden="true" />
            Accurate reducing-balance math · rounded to the rupee
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
        <MetricCard
          label="Principal"
          value={result.principal}
          helper={`${formatPercent(principalShare)} of total`}
          dotClassName="bg-[#6D6AF0]"
        />
        <MetricCard
          label="Total interest"
          value={result.totalInterest}
          helper={`${formatPercent(interestShare)} of total`}
          dotClassName="bg-[#D9A441]"
        />
        <MetricCard
          label="Total payment"
          value={result.totalPayment}
          helper={`over ${formatTenure(activeInput.tenureMonths, "short")}`}
          dotClassName="bg-muted"
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => void copySummary()}
          aria-label="Copy calculation summary"
          className="px-2 sm:px-3"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy</span>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => void sharePlan()}
          aria-label="Share calculation"
          className="px-2 sm:px-3"
        >
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Share</span>
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={saveCurrent}
          aria-label="Save plan"
          className="px-2 sm:px-3"
        >
          <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Save</span>
        </Button>
      </div>

      <p className="text-center text-[11px] leading-4 text-muted">
        Estimates only · No sign-up · Nothing leaves your browser
      </p>

      <p className="sr-only" aria-live="polite">
        {`Monthly EMI ${formatINR(debouncedEmi)}, total interest ${formatINR(
          result.totalInterest,
        )}, total payment ${formatINR(result.totalPayment)}.`}
      </p>
    </div>
  );
}
