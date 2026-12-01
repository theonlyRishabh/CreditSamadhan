import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";

interface NumberFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange" | "onBlur" | "prefix" | "size"
  > {
  value: number;
  onValueChange: (value: number) => void;
  onBlurValue?: () => void;
  format: (value: number) => string;
  parse: (raw: string) => number;
  prefix?: ReactNode;
  suffix?: ReactNode;
  liveFormat?: boolean;
  invalid?: boolean;
  inputClassName?: string;
  describedBy?: string;
}

function caretFromDigits(text: string, digits: number): number {
  if (digits <= 0) return 0;
  let count = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (/\d/.test(text[index])) {
      count += 1;
      if (count === digits) return index + 1;
    }
  }
  return text.length;
}

export function NumberField({
  value,
  onValueChange,
  onBlurValue,
  format,
  parse,
  prefix,
  suffix,
  liveFormat = false,
  invalid = false,
  inputClassName,
  describedBy,
  className,
  id,
  ...inputProps
}: NumberFieldProps) {
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState(() => format(value));
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);

  useEffect(() => {
    if (!focused) setDraft(format(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, focused]);

  useLayoutEffect(() => {
    if (pendingCaret.current !== null && inputRef.current) {
      inputRef.current.setSelectionRange(pendingCaret.current, pendingCaret.current);
      pendingCaret.current = null;
    }
  }, [draft]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    const parsed = parse(raw);
    onValueChange(parsed);

    if (liveFormat && Number.isFinite(parsed)) {
      const formatted = format(parsed);
      const caret = event.target.selectionStart ?? raw.length;
      const digitsBefore = raw.slice(0, caret).replace(/\D/g, "").length;
      setDraft(formatted);
      pendingCaret.current = caretFromDigits(formatted, digitsBefore);
    } else {
      setDraft(raw);
    }
  };

  const handleBlur = () => {
    setFocused(false);
    const parsed = parse(draft);
    if (Number.isFinite(parsed)) onValueChange(parsed);
    setDraft(format(Number.isFinite(parsed) ? parsed : value));
    onBlurValue?.();
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl border bg-elevated/60 px-3.5 py-2.5 transition-[border-color,box-shadow,background-color] duration-200",
        invalid
          ? "border-negative/60 bg-negative/5"
          : "border-line hover:border-muted/35 focus-within:border-accent/60 focus-within:bg-surface focus-within:shadow-[0_0_0_4px_hsl(var(--accent)/0.08)]",
        className,
      )}
    >
      {prefix ? (
        <span className="shrink-0 select-none text-base font-medium text-muted" aria-hidden="true">
          {prefix}
        </span>
      ) : null}
      <input
        ref={inputRef}
        id={id}
        value={draft}
        onChange={handleChange}
        onFocus={() => {
          setFocused(true);
          setDraft(format(value));
        }}
        onBlur={handleBlur}
        onKeyDown={(event) => {
          if (event.key === "Enter") inputRef.current?.blur();
        }}
        inputMode={inputProps.inputMode ?? "decimal"}
        autoComplete="off"
        spellCheck={false}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          "numeric w-full min-w-0 bg-transparent text-[22px] font-semibold tracking-[-0.03em] text-ink outline-none placeholder:text-muted/45",
          inputClassName,
        )}
        {...inputProps}
      />
      {suffix ? (
        <span className="shrink-0 select-none text-[13px] font-medium text-muted" aria-hidden="true">
          {suffix}
        </span>
      ) : null}
    </div>
  );
}
