import { SectionHeading } from "../ui/SectionHeading";
import { CalculatorInputs, PresetSelector } from "./CalculatorInputs";
import { ResultsPanel } from "../results/ResultsPanel";

export function CalculatorSection() {
  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="relative scroll-mt-20 border-t border-line/70"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[420px] w-[760px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.07),transparent)]"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          index="01"
          label="Calculator"
          title={
            <span id="calculator-heading">
              Build a repayment plan that{" "}
              <span className="font-serif italic text-gradient-accent">fits</span>.
            </span>
          }
          description="Model principal, rate and tenure together. Every value stays in sync and the numbers update as you think."
          action={<PresetSelector />}
        />
        <div className="grid gap-4 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <CalculatorInputs />
          <ResultsPanel />
        </div>
      </div>
    </section>
  );
}
