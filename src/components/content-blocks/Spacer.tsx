import { cn } from "@/lib/utils";

export type SpacerSize = "small" | "normal" | "large";
export type SpacerVariant = "default" | "inverted";

export interface SpacerProps {
  size?: SpacerSize;
  variant?: SpacerVariant;
  className?: string;
}

const sizeMap: Record<SpacerSize, string> = {
  small:  "h-[var(--container-padding-small)]",
  normal: "h-[var(--container-padding-normal)]",
  large:  "h-[var(--container-padding-large)]",
};

/**
 * Ascendum Content Block / Spacer
 *
 * Vertical rhythm spacer. Size controls the height via design tokens.
 *
 * Figma: Components → Content Block/Spacer
 * Variants: Size=Small|Normal|Large × Theme=Default|Inverted
 */
export function Spacer({ size = "large", variant = "default", className }: SpacerProps) {
  return (
    <div
      className={cn(
        "w-full shrink-0",
        sizeMap[size],
        variant === "inverted"
          ? "bg-[var(--inverted-background)]"
          : "bg-[var(--background)]",
        className
      )}
      aria-hidden="true"
    />
  );
}
