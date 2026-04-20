import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FullWidthVariant = "default" | "inverted";
export type FullWidthLayout = "text-left" | "text-right" | "text-only" | "media-only";

export interface FullWidthProps {
  variant?: FullWidthVariant;
  layout?: FullWidthLayout;
  heading?: string;
  body?: ReactNode;
  media?: ReactNode;
  className?: string;
}

/**
 * Ascendum Content Block / Full Width
 *
 * Edge-to-edge section with a text+media split or text-only layout.
 * Inverted (dark) by default as used on the Ascendum website.
 *
 * Figma: Components → Content Block/Full Width
 * Variants: Theme=Default|Inverted × Layout=Text Left|Text Right|Text Only|Media Only
 */
export function FullWidth({
  variant = "inverted",
  layout = "text-left",
  heading,
  body,
  media,
  className,
}: FullWidthProps) {
  const isInverted = variant === "inverted";
  const textColor = isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]";
  const bg = isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]";

  const textBlock = (
    <div
      className={cn("flex flex-col self-stretch shrink-0", textColor)}
      style={{
        width: "var(--full-width-half-width)",
        padding: "var(--container-padding-large)",
        gap: "var(--container-padding-small)",
      }}
    >
      {heading && (
        <p className="font-bold text-[40px] leading-none tracking-[-0.02em]">
          {heading}
        </p>
      )}
      {body && (
        <div className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em]">
          {body}
        </div>
      )}
    </div>
  );

  const mediaBlock = media ? (
    <div
      className="relative shrink-0 overflow-hidden"
      style={{ width: "var(--full-width-half-width)", height: "var(--full-width-half-width)" }}
    >
      {media}
    </div>
  ) : null;

  return (
    <div
      className={cn("w-full flex items-start overflow-hidden", bg, className)}
    >
      {layout === "text-right" ? (
        <>
          {mediaBlock}
          {textBlock}
        </>
      ) : layout === "text-only" ? (
        <div
          className={cn("w-full", textColor)}
          style={{ padding: "var(--container-padding-large)" }}
        >
          {heading && (
            <p className="font-bold text-[40px] leading-none tracking-[-0.02em]">{heading}</p>
          )}
          {body && (
            <div className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] mt-[var(--container-padding-small)]">
              {body}
            </div>
          )}
        </div>
      ) : layout === "media-only" ? (
        <div className="w-full overflow-hidden">{media}</div>
      ) : (
        <>
          {textBlock}
          {mediaBlock}
        </>
      )}
    </div>
  );
}
