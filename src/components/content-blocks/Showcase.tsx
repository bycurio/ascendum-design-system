import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ShowcaseVariant = "default" | "inverted";

export interface ShowcaseProps {
  variant?: ShowcaseVariant;
  tag?: string;
  heading?: string;
  body?: ReactNode;
  media?: ReactNode;
  /** Whether media is on the left (default is right) */
  mediaLeft?: boolean;
  className?: string;
}

/**
 * Ascendum Content Block / Showcase
 *
 * Feature section with a text+media split at full container width.
 * Used to highlight a specific capability or case study.
 *
 * Figma: Components → Content Block/Showcase
 * Variants: Theme=Default|Inverted × MediaPosition=Left|Right
 */
export function Showcase({
  variant = "default",
  tag,
  heading,
  body,
  media,
  mediaLeft = false,
  className,
}: ShowcaseProps) {
  const isInverted = variant === "inverted";
  const textColor = isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]";
  const bg = isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]";

  const textBlock = (
    <div
      className={cn("flex flex-col justify-center shrink-0", textColor)}
      style={{
        width: "var(--columns-two)",
        gap: "var(--container-padding-small)",
      }}
    >
      {tag && (
        <p className="font-bold text-[14px] leading-[1.3] tracking-[-0.02em] uppercase opacity-60">
          {tag}
        </p>
      )}
      {heading && (
        <h2 className="font-bold text-[40px] leading-none tracking-[-0.02em]">
          {heading}
        </h2>
      )}
      {body && (
        <div className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em]">
          {body}
        </div>
      )}
    </div>
  );

  const mediaBlock = (
    <div
      className="flex-1 min-w-0 overflow-hidden rounded-[var(--container-radius)]"
    >
      {media}
    </div>
  );

  return (
    <div
      className={cn("w-full flex items-center overflow-hidden", bg, className)}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
        paddingTop: "var(--container-padding-large)",
        paddingBottom: "var(--container-padding-large)",
        gap: "var(--columns-gap)",
      }}
    >
      {mediaLeft ? <>{mediaBlock}{textBlock}</> : <>{textBlock}{mediaBlock}</>}
    </div>
  );
}
