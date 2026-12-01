import { useMemo } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  type TooltipProps,
} from "recharts";
import { motion, useReducedMotion } from "framer-motion";
import { useCalculator } from "../../context/CalculatorContext";
import { CHART_COLORS } from "../../data/chartColors";
import { formatINR, formatPercent, formatTenure } from "../../utils/currency";
import { AnimatedCurrency } from "../ui/AnimatedCurrency";

interface SliceDatum {
  name: "Principal" | "Interest";
  value: number;
  share: number;
  color: string;
}

function DonutTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  const datum = item.payload as SliceDatum;
  return (
    <div className="chart-tooltip">
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: datum.color }}
          aria-hidden="true"
        />
        <span className="font-semibold text-ink">{datum.name}</span>
      </div>
      <p className="mt-1.5 text-[13px] font-semibold text-ink numeric">
        {formatINR(datum.value)}
      </p>
      <p className="mt-0.5 text-[11px] text-muted">
        {formatPercent(datum.share)} of total repayment
      </p>
    </div>
  );
}

export function DonutBreakdown() {
  const { result } = useCalculator();
  const reduceMotion = useReducedMotion();

  const data = useMemo<SliceDatum[]>(() => {
    if (!result) return [];
    const total = result.principal + result.totalInterest;
    return [
      {
        name: "Principal",
        value: result.principal,
        share: total > 0 ? (result.principal / total) * 100 : 0,
        color: CHART_COLORS.principal,
      },
      {
        name: "Interest",
        value: result.totalInterest,
        share: total > 0 ? (result.totalInterest / total) * 100 : 0,
        color: CHART_COLORS.interest,
      },
    ];
  }, [result]);

  if (!result) return null;

  const costPerRupee = result.principal > 0 ? result.totalPayment / result.principal : 1;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card flex min-w-0 flex-col p-6 sm:p-7"
      aria-labelledby="donut-title"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Principal vs interest</p>
          <h3
            id="donut-title"
            className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-ink"
          >
            Where each rupee goes
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-amber/25 bg-amber-soft px-2.5 py-1 text-[11px] font-semibold text-amber-strong dark:border-amber/20 dark:text-amber">
          {formatPercent(result.interestPercentage)} interest
        </span>
      </div>

      <div className="relative mt-3 h-[212px] w-full" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="70%"
              outerRadius="92%"
              paddingAngle={result.totalInterest > 0 ? 2.5 : 0}
              cornerRadius={5}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={!reduceMotion}
              animationDuration={750}
              animationEasing="ease-out"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            Total repayment
          </span>
          <AnimatedCurrency
            value={result.totalPayment}
            className="mt-1.5 text-[19px] font-semibold tracking-[-0.03em] text-ink"
          />
          <span className="mt-0.5 text-[11px] text-muted">
            over {formatTenure(result.tenureMonths)}
          </span>
        </div>
      </div>

      <div className="mt-2 space-y-2.5">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[12px] text-muted">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              {entry.name}
            </span>
            <span className="flex items-baseline gap-2.5">
              <span className="text-[12px] font-semibold text-ink numeric">
                {formatINR(entry.value)}
              </span>
              <span className="w-10 text-right text-[10.5px] text-muted numeric">
                {formatPercent(entry.share)}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div
        className="mt-4 flex h-2 w-full gap-0.5 overflow-hidden rounded-full"
        role="img"
        aria-label={`Repayment composition: ${formatPercent(data[0]?.share ?? 0)} principal and ${formatPercent(data[1]?.share ?? 0)} interest`}
      >
        <span
          className="h-full rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${data[0]?.share ?? 0}%`, backgroundColor: CHART_COLORS.principal }}
        />
        <span
          className="h-full rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${data[1]?.share ?? 0}%`, backgroundColor: CHART_COLORS.interest }}
        />
      </div>

      <div className="mt-5 flex items-end justify-between gap-4 rounded-xl border border-line bg-elevated/60 px-4 py-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Cost of borrowing
          </p>
          <p className="mt-1 text-[15px] font-semibold text-ink numeric">
            ₹{costPerRupee.toFixed(2)}
            <span className="ml-1 text-[11px] font-medium text-muted">per ₹1 borrowed</span>
          </p>
        </div>
        <p className="text-right text-[10.5px] leading-4 text-muted">
          {formatPercent(result.interestPercentage)} of the
          <br />
          principal as interest
        </p>
      </div>
    </motion.article>
  );
}
