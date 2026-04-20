import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "inverted";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant. "primary" = outlined on light bg. "inverted" = outlined on dark bg. */
  variant?: ButtonVariant;
  label?: string;
}

/**
 * Ascendum Button
 *
 * A sharp-cornered outlined button. Primary (dark section) and inverted
 * (light section) variants swap ink/paper. Filled hover state in both.
 *
 * Figma: Components → Button
 * Variants: Style=Primary|Inverted × State=Default|Hover|Focus|Disabled
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", label, children, className, disabled, ...props }, ref) => {
    const base = [
      "inline-flex items-center justify-center",
      "border-2 font-bold whitespace-nowrap",
      "transition-colors duration-150",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "text-[17px] leading-[0.95] tracking-[-0.02em]",
    ].join(" ");

    const variantStyles: Record<ButtonVariant, string> = {
      primary: [
        "border-[var(--button-stroke)] text-[var(--button-label)] bg-[var(--button-fill)]",
        "hover:bg-[var(--button-fill-hover)] hover:text-[var(--button-label-hover)]",
        "focus-visible:ring-[var(--button-stroke)]",
        "disabled:border-[var(--button-stroke-disabled)] disabled:text-[var(--button-label-disabled)]",
        "disabled:bg-[var(--button-fill-disabled)] disabled:cursor-not-allowed",
      ].join(" "),
      inverted: [
        "border-[var(--inverted-button-stroke)] text-[var(--inverted-button-label)] bg-[var(--inverted-button-fill)]",
        "hover:bg-[var(--inverted-button-fill-hover)] hover:text-[var(--inverted-button-label-hover)]",
        "focus-visible:ring-[var(--inverted-button-stroke)]",
        "disabled:opacity-40 disabled:cursor-not-allowed",
      ].join(" "),
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(base, variantStyles[variant], className)}
        style={{ padding: "var(--button-padding)" }}
        {...props}
      >
        {label ?? children}
      </button>
    );
  }
);

Button.displayName = "Button";
