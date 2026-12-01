import { Compass, Info, ShieldCheck, Sigma } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const principles = [
  {
    icon: Sigma,
    title: "Transparent math",
    description:
      "The standard reducing-balance formula, explicit zero-interest handling, and a schedule that closes at exactly zero.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    description:
      "No accounts, no analytics, no server round-trips. Every calculation and saved plan stays in your browser.",
  },
  {
    icon: Compass,
    title: "Built for decisions",
    description:
      "Compare presets, save scenarios, copy a summary or export the full schedule — without friction between question and answer.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-line/70"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          index="05"
          label="About"
          title={
            <span id="about-heading">
              A calmer way to{" "}
              <span className="font-serif italic text-gradient-accent">plan a loan</span>.
            </span>
          }
          description="EMI Studio is a small, focused tool built on a simple belief: borrowing decisions get better when the numbers are impossible to misread."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <article
                key={principle.title}
                className="surface-card group relative p-5 transition-[border-color,box-shadow] duration-300 hover:border-muted/30 hover:shadow-lift sm:p-6"
              >
                <span
                  className="absolute right-5 top-5 text-[10px] font-semibold text-muted/50 numeric"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/15 bg-accent-soft text-accent-strong dark:border-accent/15 dark:text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-[14px] font-semibold tracking-[-0.01em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[12px] leading-5 text-muted">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="surface-card relative overflow-hidden p-6 sm:p-7">
            <div
              className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.1),transparent)]"
              aria-hidden="true"
            />
            <p className="eyebrow">The math, in the open</p>
            <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-ink">
              Reducing-balance EMI
            </h3>

            <div className="mt-5 rounded-xl border border-line bg-elevated/60 px-4 py-5 text-center">
              <p className="font-serif text-[19px] italic leading-relaxed text-ink sm:text-[23px]">
                EMI = <span className="not-italic">P</span> × R × (1 + R)
                <sup className="text-[11px] not-italic">N</sup> / ((1 + R)
                <sup className="text-[11px] not-italic">N</sup> − 1)
              </p>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-2 text-[11px] leading-4 text-muted sm:grid-cols-3">
              <div className="rounded-lg border border-line/70 px-3 py-2">
                <dt className="font-semibold text-ink">P</dt>
                <dd>Principal loan amount</dd>
              </div>
              <div className="rounded-lg border border-line/70 px-3 py-2">
                <dt className="font-semibold text-ink">R</dt>
                <dd>Monthly rate — annual ÷ 12 ÷ 100</dd>
              </div>
              <div className="rounded-lg border border-line/70 px-3 py-2">
                <dt className="font-semibold text-ink">N</dt>
                <dd>Total monthly instalments</dd>
              </div>
            </dl>

            <p className="mt-4 flex items-start gap-2 text-[11px] leading-4 text-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong dark:text-accent" aria-hidden="true" />
              At 0% interest, the EMI is simply the principal divided across the tenure.
              The amortization table adjusts the final instalment so the balance reaches
              exactly ₹0.
            </p>
          </div>

          <div className="surface-card flex flex-col p-6 sm:p-7">
            <p className="eyebrow">A note on estimates</p>
            <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-ink">
              Numbers to plan with, not promises.
            </h3>
            <p className="mt-2 text-[12px] leading-5 text-muted">
              EMI Studio does not access your credit profile and is not a lender. Your
              bank's final EMI may differ slightly due to fees, rounding or disbursement
              dates.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-[11.5px] text-muted">
              {[
                "Rounded to the nearest rupee",
                "Final instalment self-adjusts",
                "No data leaves your device",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-[10.5px] leading-4 text-muted">
              Educational tool. Not financial advice or a loan offer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
