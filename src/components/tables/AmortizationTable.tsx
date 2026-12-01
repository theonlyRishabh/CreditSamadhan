import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { useCalculator } from "../../context/CalculatorContext";
import { formatINR } from "../../utils/currency";
import { EmptyState } from "../ui/EmptyState";
import { IconButton } from "../ui/IconButton";
import { Button } from "../ui/Button";
import { cn } from "../../utils/cn";
import type { AmortizationRow } from "../../types";

const PAGE_SIZE = 12;

function MobileRow({ row, isLast }: { row: AmortizationRow; isLast: boolean }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const detailsId = `schedule-detail-${row.month}`;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={detailsId}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-elevated/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-elevated text-[10px] font-semibold text-muted numeric">
            {String(row.month).padStart(2, "0")}
          </span>
          <span className="truncate text-[12px] font-medium text-ink">
            Month {row.month}
            {isLast ? (
              <span className="ml-2 rounded-full bg-positive/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-positive">
                Paid off
              </span>
            ) : null}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.08em] text-muted">Balance</span>
          <span className="text-[11.5px] font-semibold text-ink numeric">
            {formatINR(row.closingBalance)}
          </span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-muted transition-transform duration-200",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={detailsId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2 px-4 pb-4">
              {[
                ["Opening balance", row.openingBalance],
                ["EMI", row.emi],
                ["Principal paid", row.principalPaid],
                ["Interest paid", row.interestPaid],
              ].map(([label, value]) => (
                <div
                  key={label as string}
                  className="rounded-lg border border-line/70 bg-elevated/60 px-3 py-2"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                    {label}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 text-[11.5px] font-semibold text-ink numeric",
                      label === "Interest paid" && "text-amber-strong dark:text-amber",
                    )}
                  >
                    {formatINR(value as number)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function AmortizationTable() {
  const { schedule, activeInput } = useCalculator();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [query, activeInput.principal, activeInput.annualRate, activeInput.tenureMonths]);

  const filtered = useMemo(() => {
    if (!query) return schedule;
    return schedule.filter((row) => String(row.month).includes(query));
  }, [schedule, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const rows = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const rangeStart = filtered.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, filtered.length);

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
            Amortization schedule
          </h3>
          <p className="mt-0.5 text-[11px] text-muted">
            {activeInput.tenureMonths} instalments · reducing balance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-none">
            <label htmlFor="month-search" className="sr-only">
              Search by month
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="month-search"
              type="text"
              inputMode="numeric"
              value={query}
              onChange={(event) => setQuery(event.target.value.replace(/[^\d]/g, ""))}
              placeholder="Search month"
              className="h-9 w-full rounded-lg border border-line bg-elevated/60 pl-8 pr-8 text-[12px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-accent/60 focus:shadow-[0_0_0_3px_hsl(var(--accent)/0.08)] sm:w-[160px]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear month search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No matching months"
          description={`No instalments match "${query}". Try a month between 1 and ${activeInput.tenureMonths}.`}
          action={
            <Button variant="secondary" size="sm" onClick={() => setQuery("")}>
              Clear search
            </Button>
          }
        />
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[760px] border-collapse text-[12px]">
              <caption className="sr-only">
                Month-by-month amortization schedule showing opening balance, EMI,
                principal, interest and remaining balance.
              </caption>
              <thead>
                <tr className="border-b border-line bg-elevated/50 text-[10px] uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="px-5 py-3 text-left font-semibold">
                    Month
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Opening balance
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    EMI
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Principal
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Interest
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const isLast = row.month === activeInput.tenureMonths;
                  return (
                    <tr
                      key={row.month}
                      className="border-b border-line/60 transition-colors last:border-0 hover:bg-elevated/45"
                    >
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center gap-2">
                          <span className="font-semibold text-ink numeric">
                            {String(row.month).padStart(2, "0")}
                          </span>
                          {isLast ? (
                            <span className="rounded-full bg-positive/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-positive">
                              Paid off
                            </span>
                          ) : null}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-muted numeric">
                        {formatINR(row.openingBalance)}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-ink numeric">
                        {formatINR(row.emi)}
                      </td>
                      <td className="px-4 py-3 text-right text-ink numeric">
                        {formatINR(row.principalPaid)}
                      </td>
                      <td className="px-4 py-3 text-right text-amber-strong numeric dark:text-amber">
                        {formatINR(row.interestPaid)}
                      </td>
                      <td className="px-5 py-3 text-right font-semibold text-ink numeric">
                        {formatINR(row.closingBalance)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-line/60 md:hidden">
            {rows.map((row) => (
              <MobileRow
                key={row.month}
                row={row}
                isLast={row.month === activeInput.tenureMonths}
              />
            ))}
          </div>
        </>
      )}

      <div className="flex flex-col items-center justify-between gap-3 border-t border-line px-4 py-3.5 sm:flex-row sm:px-5">
        <p className="text-[11px] text-muted" aria-live="polite">
          {filtered.length === 0
            ? "No instalments to show"
            : query
              ? `${filtered.length} matching month${filtered.length === 1 ? "" : "s"}`
              : `Months ${rangeStart}–${rangeEnd} of ${filtered.length}`}
        </p>
        <div className="flex items-center gap-1">
          <IconButton
            label="Previous page"
            disabled={safePage <= 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </IconButton>
          <span className="min-w-[86px] text-center text-[11px] font-medium text-muted numeric">
            Page {safePage} of {totalPages}
          </span>
          <IconButton
            label="Next page"
            disabled={safePage >= totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
