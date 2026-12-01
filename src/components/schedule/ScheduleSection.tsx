import { lazy, Suspense } from "react";
import { Download } from "lucide-react";
import { useCalculator } from "../../context/CalculatorContext";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { TableSkeleton } from "../ui/Skeletons";
import { formatTenure } from "../../utils/currency";

const AmortizationTable = lazy(() =>
  import("../tables/AmortizationTable").then((module) => ({
    default: module.AmortizationTable,
  })),
);

export function ScheduleSection() {
  const { activeInput, downloadSchedule } = useCalculator();

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="relative scroll-mt-20 border-t border-line/70"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          index="03"
          label="Schedule"
          title={
            <span id="schedule-heading">
              Every instalment,{" "}
              <span className="font-serif italic text-gradient-accent">accounted</span> for.
            </span>
          }
          description={`A month-by-month reducing-balance schedule for ${formatTenure(
            activeInput.tenureMonths,
          )}. Search a month, page through the years, or export the full table.`}
          action={
            <Button variant="secondary" size="md" onClick={downloadSchedule}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Export CSV
            </Button>
          }
        />
        <Suspense fallback={<TableSkeleton />}>
          <AmortizationTable />
        </Suspense>
        <p className="mt-3 flex items-start gap-2 text-[11.5px] leading-4 text-muted">
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted/60" aria-hidden="true" />
          The final instalment is adjusted by a few rupees so the outstanding balance closes
          exactly at zero. All figures are rounded to the nearest rupee.
        </p>
      </div>
    </section>
  );
}
