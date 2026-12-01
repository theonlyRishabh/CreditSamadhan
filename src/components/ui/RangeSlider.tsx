import { type CSSProperties } from "react";
import { cn } from "../../utils/cn";

interface RangeSliderProps {
  id: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  formatValue: (value: number) => string;
  minLabel: string;
  maxLabel: string;
  ariaLabel: string;
  className?: string;
}

export function RangeSlider({
  id,
  value,
  min,
  max,
  step,
  onChange,
  formatValue,
  minLabel,
  maxLabel,
  ariaLabel,
  className,
}: RangeSliderProps) {
  const safeValue = Number.isFinite(value) ? value : min;
  const clamped = Math.min(Math.max(safeValue, min), max);
  const percent = ((clamped - min) / (max - min)) * 100;
  const bubbleLeft = `calc(${percent}% + ${(0.5 - percent / 100) * 20}px)`;
  const fillStyle = { "--fill": `${percent}%` } as CSSProperties;

  return (
    <div className={cn("range-group relative select-none pt-1 sm:pt-9", className)}>
      <span
        className="range-bubble hidden sm:block"
        style={{ left: bubbleLeft }}
        aria-hidden="true"
      >
        {formatValue(clamped)}
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamped}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range block w-full"
        style={fillStyle}
        aria-label={ariaLabel}
        aria-valuetext={formatValue(clamped)}
      />
      <div className="mt-1 flex items-center justify-between text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
