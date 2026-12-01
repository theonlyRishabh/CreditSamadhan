import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export function SectionHeading({
  index,
  label,
  title,
  description,
  action,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="numeric text-[11px] font-semibold text-accent-strong dark:text-accent">
            {index}
          </span>
          <span className="h-px w-8 bg-line" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            {label}
          </span>
        </div>
        <h2 className="text-[clamp(1.65rem,3.4vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-xl text-[14px] leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
