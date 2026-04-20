import { cn } from "@/lib/utils";

export type QuoteVariant = "default" | "inverted";
export type QuoteSize = "h1" | "h2";

export interface QuoteProps {
  quote: string;
  authorName?: string;
  authorTitle?: string;
  authorCompany?: string;
  variant?: QuoteVariant;
  size?: QuoteSize;
  className?: string;
}

/**
 * Ascendum Content Block / Quote
 *
 * Blockquote with left rule, large heading-scale text, and attribution.
 * Default and inverted variants.
 *
 * Figma: Components → Content Block/Quote
 * Variants: Size=H1|H2 × Theme=Default|Inverted
 */
export function Quote({
  quote,
  authorName,
  authorTitle,
  authorCompany,
  variant = "default",
  size = "h2",
  className,
}: QuoteProps) {
  const isInverted = variant === "inverted";
  const textColor = isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]";
  const lineColor = isInverted
    ? "border-[var(--inverted-quote-line)]"
    : "border-[var(--quote-line)]";

  const quoteSize =
    size === "h1"
      ? "text-[56px] md:text-[42px] leading-none tracking-[-0.02em]"
      : "text-[40px] md:text-[32px] leading-none tracking-[-0.02em]";

  return (
    <div
      className={cn(
        "w-full",
        isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
        paddingTop: "var(--container-padding-normal)",
        paddingBottom: "var(--container-padding-normal)",
      }}
    >
      <blockquote
        className={cn(
          "flex flex-col border-l-[5px] pl-[var(--container-padding-normal)]",
          lineColor
        )}
        style={{
          gap: "var(--container-padding-small)",
          maxWidth: "var(--columns-one)",
        }}
      >
        <p className={cn("font-bold whitespace-pre-wrap", quoteSize, textColor)}>
          {quote}
        </p>

        {(authorName || authorTitle || authorCompany) && (
          <footer
            className={cn("flex flex-col", textColor)}
            style={{ gap: "var(--container-padding-tiny)" }}
          >
            {authorName && (
              <cite className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] not-italic">
                {authorName}
              </cite>
            )}
            <div
              className="flex flex-col font-normal text-[18px] leading-[1.3] tracking-[-0.02em]"
              style={{ gap: "var(--container-padding-extra-tiny)" }}
            >
              {authorTitle && <span>{authorTitle}</span>}
              {authorCompany && <span>{authorCompany}</span>}
            </div>
          </footer>
        )}
      </blockquote>
    </div>
  );
}
