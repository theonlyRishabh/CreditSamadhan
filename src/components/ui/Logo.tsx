import { useId } from "react";
import { cn } from "../../utils/cn";

export function Logo({
  className,
  showWordmark = true,
  markClassName,
}: {
  className?: string;
  showWordmark?: boolean;
  markClassName?: string;
}) {
  const gradientId = useId();

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 40 40"
        className={cn("h-8 w-8 shrink-0", markClassName)}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" className="fill-[#101223]" />
        <rect x="9" y="9" width="4.5" height="22" rx="2.25" fill="#F5F5F2" opacity="0.95" />
        <rect x="17" y="14" width="4.5" height="17" rx="2.25" fill="#F5F5F2" opacity="0.65" />
        <rect
          x="25"
          y="19.5"
          width="4.5"
          height="11.5"
          rx="2.25"
          fill={`url(#${gradientId})`}
        />
        <circle cx="27.25" cy="12.5" r="2.75" fill={`url(#${gradientId})`} />
        <defs>
          <linearGradient
            id={gradientId}
            x1="25"
            y1="10"
            x2="30"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8B8CF8" />
            <stop offset="1" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
      </svg>
      {showWordmark ? (
        <span className="flex items-baseline gap-1.5">
          <span className="text-[17px] font-extrabold tracking-[-0.04em] text-ink">
            EMI
          </span>
          <span className="font-serif text-[19px] italic leading-none text-ink/90">
            Studio
          </span>
        </span>
      ) : null}
    </span>
  );
}
