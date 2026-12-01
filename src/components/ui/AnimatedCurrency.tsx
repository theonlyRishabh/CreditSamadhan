import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";
import { formatINR, formatINRPrecise } from "../../utils/currency";
import { cn } from "../../utils/cn";

export function AnimatedCurrency({
  value,
  className,
  precise = false,
  ariaLabel,
}: {
  value: number;
  className?: string;
  precise?: boolean;
  ariaLabel?: string;
}) {
  const animated = useAnimatedNumber(value);
  return (
    <span
      className={cn("numeric", className)}
      aria-label={ariaLabel}
    >
      {precise ? formatINRPrecise(animated) : formatINR(animated)}
    </span>
  );
}

export function AnimatedValue({
  value,
  format,
  className,
}: {
  value: number;
  format: (value: number) => string;
  className?: string;
}) {
  const animated = useAnimatedNumber(value);
  return <span className={cn("numeric", className)}>{format(animated)}</span>;
}
