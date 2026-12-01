import { ArrowUp, Github, ShieldCheck } from "lucide-react";
import { Logo } from "../ui/Logo";
import { SITE } from "../../data/site";

const productLinks = [
  { href: "#calculator", label: "Calculator" },
  { href: "#insights", label: "Insights" },
  { href: "#schedule", label: "Amortization schedule" },
  { href: "#saved", label: "Saved plans" },
];

const trustPoints = [
  "Reducing-balance math",
  "Stored locally, always",
  "No account required",
];

export function Footer() {
  return (
    <footer className="border-t border-line/70 bg-surface/40">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="EMI Studio — back to top" className="inline-block">
              <Logo />
            </a>
            <p className="mt-4 max-w-xs text-[12px] leading-5 text-muted">
              A precise, private loan calculator for people who want to understand the
              numbers before they sign.
            </p>
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted transition-colors hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              View source on GitHub
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Product
            </p>
            <ul className="mt-3 space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[12px] text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Trust
            </p>
            <ul className="mt-3 space-y-2">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5 text-[12px] text-muted">
                  <ShieldCheck className="h-3 w-3 text-accent-strong dark:text-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="#top"
              className="mt-5 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted transition-colors hover:text-ink"
            >
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-xl text-[11px] leading-4 text-muted">
            EMI Studio is an educational calculator. Figures are estimates and do not
            constitute a loan offer or financial advice. Actual EMIs depend on your
            lender's terms, fees and disbursement dates.
          </p>
          <p className="shrink-0 text-[10.5px] text-muted">
            © {new Date().getFullYear()} EMI Studio · Built for clarity
          </p>
        </div>
      </div>
    </footer>
  );
}
