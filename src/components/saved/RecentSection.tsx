import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Bookmark, BookmarkPlus, Trash2 } from "lucide-react";
import { useCalculator } from "../../context/CalculatorContext";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { EmptyState } from "../ui/EmptyState";
import {
  formatINR,
  formatINRCompact,
  formatPercent,
  formatTenure,
} from "../../utils/currency";
import { formatRelativeDate } from "../../utils/date";
import { cn } from "../../utils/cn";

export function RecentSection() {
  const { saved, saveCurrent, loadSaved, removeSaved, clearSaved } = useCalculator();
  const [confirmClear, setConfirmClear] = useState(false);
  const timerRef = useRef<number>();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      timerRef.current = window.setTimeout(() => setConfirmClear(false), 3200);
      return;
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setConfirmClear(false);
    clearSaved();
  };

  const handleLoad = (id: string) => {
    const entry = saved.find((item) => item.id === id);
    if (!entry) return;
    loadSaved(entry);
    document.getElementById("calculator")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="saved"
      aria-labelledby="saved-heading"
      className="relative scroll-mt-20 border-t border-line/70"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          index="04"
          label="Saved plans"
          title={
            <span id="saved-heading">
              Compare scenarios,{" "}
              <span className="font-serif italic text-gradient-accent">side by side</span>.
            </span>
          }
          description="Save the plans you want to revisit. Everything stays in this browser — no account, no cloud."
          action={
            saved.length > 0 ? (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-muted numeric">{saved.length} of 8</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  className={cn(
                    confirmClear &&
                      "text-negative hover:bg-negative/5 hover:text-negative",
                  )}
                >
                  {confirmClear ? "Confirm clear?" : "Clear all"}
                </Button>
              </div>
            ) : null
          }
        />

        {saved.length === 0 ? (
          <div className="surface-card">
            <EmptyState
              icon={Bookmark}
              title="No saved plans yet"
              description="Save your current calculation to compare rates, tenures and loan sizes without re-entering anything."
              action={
                <Button variant="primary" size="md" onClick={saveCurrent}>
                  <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                  Save current plan
                </Button>
              }
            />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {saved.map((entry) => {
              const principalShare =
                entry.totalPayment > 0 ? (entry.input.principal / entry.totalPayment) * 100 : 100;
              const interestShare = Math.max(0, 100 - principalShare);
              return (
                <article
                  key={entry.id}
                  className="surface-card group flex flex-col p-4 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-muted/30 hover:shadow-lift sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.14em] text-accent-strong dark:text-accent">
                        {entry.label}
                      </p>
                      <p className="mt-1 text-[10.5px] text-muted">
                        {formatRelativeDate(entry.createdAt)}
                      </p>
                    </div>
                    <IconButton
                      label={`Remove saved plan: ${entry.label}`}
                      onClick={() => removeSaved(entry.id)}
                      className="h-7 w-7 opacity-60 transition-opacity group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </IconButton>
                  </div>

                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-[23px] font-semibold leading-none tracking-[-0.04em] text-ink numeric">
                      {formatINR(entry.emi)}
                    </span>
                    <span className="text-[11px] font-medium text-muted">/ mo</span>
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted">
                    <span className="numeric">{formatINRCompact(entry.input.principal)}</span>
                    <span className="h-0.5 w-0.5 rounded-full bg-muted/60" aria-hidden="true" />
                    <span className="numeric">{formatPercent(entry.input.annualRate, 2)}</span>
                    <span className="h-0.5 w-0.5 rounded-full bg-muted/60" aria-hidden="true" />
                    <span>{formatTenure(entry.input.tenureMonths, "short")}</span>
                  </div>

                  <div className="mt-4 flex h-1 w-full gap-0.5 overflow-hidden rounded-full bg-line/60">
                    <span
                      className="h-full rounded-full bg-[#6D6AF0]"
                      style={{ width: `${principalShare}%` }}
                      aria-hidden="true"
                    />
                    <span
                      className="h-full rounded-full bg-[#D9A441]"
                      style={{ width: `${interestShare}%` }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-[10.5px] text-muted">
                      Total{" "}
                      <span className="font-medium text-ink/80 numeric">
                        {formatINRCompact(entry.totalPayment)}
                      </span>
                    </span>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleLoad(entry.id)}
                    >
                      Load plan
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
