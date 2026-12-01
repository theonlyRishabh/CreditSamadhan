import { lazy, Suspense } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { ChartSkeleton } from "../ui/Skeletons";

const DonutBreakdown = lazy(() =>
  import("../charts/DonutBreakdown").then((module) => ({
    default: module.DonutBreakdown,
  })),
);

const BalanceChart = lazy(() =>
  import("../charts/BalanceChart").then((module) => ({
    default: module.BalanceChart,
  })),
);

export function InsightsSection() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative scroll-mt-20 border-t border-line/70"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          index="02"
          label="Insights"
          title={
            <span id="insights-heading">
              See where the money{" "}
              <span className="font-serif italic text-gradient-accent">actually</span> goes.
            </span>
          }
          description="A visual read on repayment composition, borrowing cost and how quickly your outstanding balance falls."
        />
        <div className="grid gap-4 lg:grid-cols-[0.94fr_1.06fr]">
          <Suspense fallback={<ChartSkeleton />}>
            <DonutBreakdown />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <BalanceChart />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
