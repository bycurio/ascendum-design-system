import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ColumnCount = 1 | 2 | 3 | 4 | 5 | 6;
export type ColumnsVariant = "default" | "inverted";

export interface ColumnItem {
  icon?: ReactNode;
  title?: string;
  body: ReactNode;
  media?: ReactNode;
}

export interface ColumnsProps {
  /** Number of columns (1–6). Maps to --columns-* tokens. */
  columns?: ColumnCount;
  variant?: ColumnsVariant;
  items: ColumnItem[];
  className?: string;
}

/**
 * Ascendum Content Block / Columns
 *
 * Responsive column grid. Each item can have an icon, title, and body.
 * Columns collapse to single on mobile.
 *
 * Figma: Components → Content Block/Columns, Column
 * Variants: Columns=1–6 × Theme=Default|Inverted
 */
export function Columns({
  columns = 2,
  variant = "default",
  items,
  className,
}: ColumnsProps) {
  const isInverted = variant === "inverted";

  const colWidthVar = `var(--columns-${
    ["one","two","three","four","five","six"][columns - 1]
  })`;

  return (
    <div
      className={cn(
        "w-full flex flex-wrap content-start items-start",
        isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
        paddingTop: "var(--container-padding-normal)",
        paddingBottom: "var(--container-padding-normal)",
        gap: "var(--columns-gap)",
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(
            "flex items-start",
            isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]"
          )}
          style={{
            width: colWidthVar,
            gap: "var(--container-padding-tiny)",
            padding: "var(--container-padding-none)",
          }}
        >
          {item.icon && (
            <div
              className="shrink-0 overflow-hidden"
              style={{
                width: "var(--body-icon)",
                height: "var(--body-icon)",
                color: isInverted ? "var(--inverted-icon)" : "var(--icon)",
              }}
            >
              {item.icon}
            </div>
          )}
          <div
            className="flex flex-col flex-1 min-w-0"
            style={{ gap: "var(--container-padding-tiny)" }}
          >
            {item.media && (
              <div
                className={cn(
                  "w-full overflow-hidden",
                  "rounded-[var(--container-radius)]"
                )}
              >
                {item.media}
              </div>
            )}
            {item.title && (
              <p
                className={cn(
                  "font-bold text-[18px] leading-[1.3] tracking-[-0.02em]",
                  isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]"
                )}
              >
                {item.title}
              </p>
            )}
            {item.body && (
              <div
                className={cn(
                  "font-normal text-[18px] leading-[1.3] tracking-[-0.02em]",
                  isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]"
                )}
              >
                {item.body}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
