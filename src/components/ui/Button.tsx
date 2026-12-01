import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "accent";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-ink text-canvas shadow-sm hover:bg-ink/90 hover:shadow-md dark:bg-ink dark:text-canvas",
  secondary:
    "border border-line bg-surface text-ink hover:border-muted/40 hover:bg-elevated",
  ghost: "text-muted hover:bg-elevated hover:text-ink",
  accent:
    "bg-accent-strong text-white shadow-sm hover:bg-accent-strong/90 dark:bg-accent dark:text-[#0c0e17] dark:hover:bg-accent/90",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-8 gap-1.5 rounded-lg px-3 text-xs",
  md: "h-10 gap-2 rounded-lg px-4 text-[13px]",
  lg: "h-11 gap-2 rounded-xl px-5 text-sm",
};

export const buttonClasses = (variant: Variant = "primary", size: Size = "md") =>
  cn(
    "inline-flex select-none items-center justify-center font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
  );

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonClasses(variant, size), className)}
      {...props}
    />
  ),
);

Button.displayName = "Button";
