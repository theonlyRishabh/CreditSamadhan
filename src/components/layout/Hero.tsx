import { ArrowRight, CalendarCheck2, ShieldCheck, Sigma, Sparkles, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { buttonClasses } from "../ui/Button";
import { formatINR, formatINRCompact } from "../../utils/currency";
import { calculateEmi, DEFAULT_INPUT } from "../../utils/emi";
import { generateAmortizationSchedule } from "../../utils/amortization";

const HERO_INPUT = DEFAULT_INPUT;
const HERO_RESULT = calculateEmi(HERO_INPUT);
const HERO_SCHEDULE = generateAmortizationSchedule(HERO_INPUT);

const CHART_WIDTH = 360;
const CHART_HEIGHT = 160;
const PAD_TOP = 16;
const PAD_BOTTOM = 16;

function buildPoints() {
  const usableHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;
  return HERO_SCHEDULE.map((row, index) => {
    const x = (index / Math.max(1, HERO_SCHEDULE.length - 1)) * CHART_WIDTH;
    const y = PAD_TOP + (1 - row.closingBalance / HERO_INPUT.principal) * usableHeight;
    return [x, y] as const;
  });
}

const POINTS = buildPoints();
const LINE_PATH = POINTS.map(
  ([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`,
).join(" ");
const AREA_PATH = `${LINE_PATH} L ${CHART_WIDTH} ${CHART_HEIGHT} L 0 ${CHART_HEIGHT} Z`;
const MARKER_INDEX = Math.min(35, HERO_SCHEDULE.length - 1);
const MARKER = POINTS[MARKER_INDEX];
const MARKER_BALANCE = HERO_SCHEDULE[MARKER_INDEX]?.closingBalance ?? 0;

function HeroVisual() {
  const reduceMotion = useReducedMotion();

  if (!HERO_RESULT) return null;

  return (
    <div className="relative mx-auto w-full max-w-[470px] pb-8 lg:max-w-none">
      <div
        className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(70%_70%_at_60%_30%,hsl(var(--accent)/0.14),transparent_75%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-5 -top-8 select-none font-serif text-[170px] italic leading-none text-ink/[0.045] sm:text-[220px]"
        aria-hidden="true"
      >
        ₹
      </div>

      <div className="surface-card grain relative overflow-hidden p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              Illustrative
            </span>
            <h2 className="mt-3 text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
              Balance over time
            </h2>
            <p className="mt-0.5 text-[11.5px] text-muted">
              ₹10L at 8.5% p.a. over 5 years
            </p>
          </div>
          <span className="rounded-lg border border-line bg-elevated px-2.5 py-1 text-[10.5px] font-semibold text-muted numeric">
            60 mo
          </span>
        </div>

        <div className="mt-4 w-full">
          <div className="relative h-[166px] w-full">
          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible text-muted"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hero-balance-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6D6AF0" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#6D6AF0" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hero-balance-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8B8CF8" />
                <stop offset="100%" stopColor="#6D6AF0" />
              </linearGradient>
            </defs>
            {[16, 50, 84, 118, 152].map((y) => (
              <line
                key={y}
                x1="0"
                x2={CHART_WIDTH}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeDasharray="3 6"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <motion.path
              d={AREA_PATH}
              fill="url(#hero-balance-fill)"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.65 }}
            />
            <path
              d={LINE_PATH}
              fill="none"
              stroke="url(#hero-balance-line)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="hero-line-draw"
            />
          </svg>

          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(MARKER[0] / CHART_WIDTH) * 100}%`,
              top: `${(MARKER[1] / CHART_HEIGHT) * 100}%`,
            }}
            aria-hidden="true"
          >
            <span className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-[#6D6AF0]/25" />
            <span className="relative block h-2 w-2 rounded-full border-2 border-white bg-[#6D6AF0] shadow-sm" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-surface px-2 py-1 text-[10px] font-semibold text-ink shadow-lift">
              Month {MARKER_INDEX + 1} · {formatINRCompact(MARKER_BALANCE)}
            </span>
          </div>
          </div>

          <div className="mt-1 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
            <span>Now</span>
            <span>Year 5</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Monthly EMI
            </p>
            <p className="mt-1 text-[17px] font-semibold tracking-[-0.03em] text-ink numeric">
              {formatINR(HERO_RESULT.emi)}
            </p>
          </div>
          <div className="border-l border-line pl-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Total interest
            </p>
            <p className="mt-1 text-[17px] font-semibold tracking-[-0.03em] text-ink numeric">
              {formatINR(HERO_RESULT.totalInterest)}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-1 right-3 flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-lift sm:right-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent-strong dark:text-accent">
          <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
            Debt-free at
          </span>
          <span className="block text-[12px] font-semibold text-ink">
            Month 60 · 5 years
          </span>
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-[-20%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.12),transparent)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-52 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,hsl(262_70%_55%/0.07),transparent)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1180px] px-5 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12">
          <div>
            <div
              className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted shadow-sm backdrop-blur"
              style={{ animationDelay: "40ms" }}
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Smart Financial Planning
            </div>

            <h1
              id="hero-heading"
              className="mt-6 animate-fade-up text-[clamp(2.6rem,6.4vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink"
              style={{ animationDelay: "110ms" }}
            >
              Plan your loan.
              <span className="mt-1 block font-serif font-normal italic leading-[1.02] tracking-[-0.02em] text-gradient-accent">
                Own your future.
              </span>
            </h1>

            <p
              className="mt-6 max-w-[430px] animate-fade-up text-[14.5px] leading-7 text-muted"
              style={{ animationDelay: "180ms" }}
            >
              Calculate your monthly EMI, understand your interest costs, and make
              smarter borrowing decisions — with every rupee accounted for.
            </p>

            <div
              className="mt-8 flex animate-fade-up flex-col gap-2.5 sm:flex-row sm:items-center"
              style={{ animationDelay: "250ms" }}
            >
              <a
                href="#calculator"
                className={`${buttonClasses("primary", "lg")} group`}
              >
                Start calculating
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#insights"
                className={buttonClasses("secondary", "lg")}
              >
                <Sparkles className="h-4 w-4 text-accent-strong dark:text-accent" aria-hidden="true" />
                Explore the breakdown
              </a>
            </div>

            <ul
              className="mt-9 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-2.5 text-[11.5px] font-medium text-muted"
              style={{ animationDelay: "320ms" }}
            >
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-accent-strong dark:text-accent" aria-hidden="true" />
                Private by default
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Sigma className="h-3.5 w-3.5 text-accent-strong dark:text-accent" aria-hidden="true" />
                Reducing-balance math
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-accent-strong dark:text-accent" aria-hidden="true" />
                Instant recalculation
              </li>
            </ul>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "220ms" }}>
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
