import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TextOnMediaVariant = "default" | "inverted";

export interface TextOnMediaProps {
  variant?: TextOnMediaVariant;
  body: ReactNode;
  /** Optional media behind the text (currently unused in base variant) */
  media?: ReactNode;
  className?: string;
}

/**
 * Ascendum Content Block / Text on Media
 *
 * A text overlay block, typically rendered as a dark banner over or below
 * a media element. Used for captions like "Designed by our award-winning team."
 *
 * Figma: Components → Content Block/Text on Media
 * Variants: Theme=Default|Inverted × HasMedia=True|False
 */
export function TextOnMedia({ variant = "inverted", body, media, className }: TextOnMediaProps) {
  const isInverted = variant === "inverted";
  return (
    <div
      className={cn(
        "relative w-full flex flex-col overflow-hidden",
        isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
        paddingTop: "var(--container-padding-normal)",
        paddingBottom: "var(--container-padding-normal)",
        gap: "var(--container-padding-small)",
      }}
    >
      {media && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {media}
        </div>
      )}
      <div
        className={cn(
          "font-bold text-[20px] leading-[1.3] tracking-[-0.01em]",
          isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]"
        )}
        style={{ maxWidth: "var(--columns-two)" }}
      >
        {body}
      </div>
    </div>
  );
}
