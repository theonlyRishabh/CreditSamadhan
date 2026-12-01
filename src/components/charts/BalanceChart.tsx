import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
} from "recharts";
import { motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { useCalculator } from "../../context/CalculatorContext";
import { CHART_COLORS } from "../../data/chartColors";
import { formatINR, formatINRCompact } from "../../utils/currency";

interface BalanceDatum {
  month: number;
  openingBalance: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

function BalanceTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const datum = payload[0].payload as BalanceDatum;
  return (
    <div className="chart-tooltip min-w-[186px]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
        Month {datum.month}
      </p>
      <p className="mt-1.5 text-[15px] font-semibold text-ink numeric">
        {formatINR(datum.closingBalance)}
      </p>
      <p className="text-[11px] text-muted">outstanding balance</p>
      <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-line pt-2.5 text-[11px]">
        <span className="text-muted">Principal</span>
        <span className="text-right font-medium text-ink numeric">
          {formatINR(datum.principalPaid)}
        </span>
        <span className="text-muted">Interest</span>
        <span className="text-right font-medium text-amber-strong numeric dark:text-amber">
          {formatINR(datum.interestPaid)}
        </span>
        <span className="text-muted">EMI</span>
        <span className="text-right font-medium text-ink numeric">
          {formatINR(datum.emi)}
        </span>
      </div>
    </div>
  );
}

function buildTicks(tenure: number): number[] {
  if (tenure <= 1) return [1];
  if (tenure <= 12) {
    const mid = Math.round(tenure / 2);
    return Array.from(new Set([1, mid, tenure]));
  }
  const step = Math.max(6, Math.round(tenure / 5 / 6) * 6);
  const ticks: number[] = [1];
  for (let month = step; month < tenure; month += step) ticks.push(month);
  ticks.push(tenure);
  return ticks;
}

export function BalanceChart() {
  const { schedule, activeInput, result } = useCalculator();
  const reduceMotion = useReducedMotion();

  const data = useMemo<BalanceDatum[]>(
    () =>
      schedule.map((row) => ({
        month: row.month,
        openingBalance: row.openingBalance,
        emi: row.emi,
        principalPaid: row.principalPaid,
        interestPaid: row.interestPaid,
        closingBalance: row.closingBalance,
      })),
    [schedule],
  );

  const ticks = useMemo(
    () => buildTicks(activeInput.tenureMonths),
    [activeInput.tenureMonths],
  );

  const halfwayMonth = useMemo(() => {
    const midpoint = activeInput.principal / 2;
    return schedule.find((row) => row.closingBalance <= midpoint)?.month ?? null;
  }, [schedule, activeInput.principal]);

  if (!result) return null;

  const tickFormatter = (month: number) => {
    if (activeInput.tenureMonths <= 12) return `M${month}`;
    if (month <= 1) return "Now";
    return `Y${Math.round(month / 12)}`;
  };

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card flex min-w-0 flex-col p-6 sm:p-7"
      aria-labelledby="balance-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Amortization outlook</p>
          <h3
            id="balance-title"
            className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-ink"
          >
            How your balance unwinds
          </h3>
        </div>
        {halfwayMonth ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Balance halves by month {halfwayMonth}
          </span>
        ) : null}
      </div>

      <div
        className="mt-5 h-[232px] w-full text-muted"
        role="img"
        aria-label={`Outstanding balance falls from ${formatINR(activeInput.principal)} to zero over ${activeInput.tenureMonths} months.`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 6, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.principal} stopOpacity={0.26} />
                <stop offset="100%" stopColor={CHART_COLORS.principal} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 6"
              stroke={CHART_COLORS.grid}
            />
            <XAxis
              dataKey="month"
              type="number"
              domain={[1, activeInput.tenureMonths]}
              ticks={ticks}
              tickFormatter={tickFormatter}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              tick={{ fontSize: 10.5, fill: "currentColor" }}
            />
            <YAxis
              tickFormatter={(value: number) => formatINRCompact(value)}
              axisLine={false}
              tickLine={false}
              tickMargin={6}
              width={48}
              tick={{ fontSize: 10.5, fill: "currentColor" }}
            />
            <Tooltip
              content={<BalanceTooltip />}
              cursor={{ stroke: "rgba(128, 130, 145, 0.4)", strokeDasharray: "4 4" }}
            />
            <Area
              type="monotone"
              dataKey="closingBalance"
              stroke={CHART_COLORS.principal}
              strokeWidth={2.2}
              fill="url(#balanceFill)"
              dot={false}
              activeDot={{
                r: 4,
                fill: "#ffffff",
                stroke: CHART_COLORS.principal,
                strokeWidth: 2,
              }}
              isAnimationActive={!reduceMotion}
              animationDuration={850}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-[11.5px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          Interest is front-loaded — early EMIs are mostly interest.
        </span>
        <span>
          Final balance{" "}
          <strong className="font-semibold text-ink numeric">₹0</strong>
        </span>
      </div>
    </motion.article>
  );
}
