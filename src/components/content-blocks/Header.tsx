import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type HeaderLevel = "h1" | "h2" | "h3";
export type HeaderVariant = "default" | "inverted";

export interface HeaderProps {
  /** Heading level and visual size. */
  level?: HeaderLevel;
  variant?: HeaderVariant;
  /** Plain text heading. */
  heading?: string;
  /** Optional gradient text below the heading (e.g. client name). */
  gradientText?: string;
  /** Gradient CSS value. Defaults to brand team gradient. */
  gradient?: string;
  children?: ReactNode;
  className?: string;
}

const levelStyles: Record<HeaderLevel, string> = {
  h1: "text-[56px] md:text-[42px] font-bold leading-none tracking-[-0.02em]",
  h2: "text-[40px] md:text-[32px] font-bold leading-none tracking-[-0.02em]",
  h3: "text-[20px] font-bold leading-[1.3] tracking-[-0.01em]",
};

/**
 * Ascendum Content Block / Header
 *
 * Section headings at three scale levels. Supports an optional gradient
 * text line (used for client/project names on the website).
 *
 * Figma: Components → Content Block/Header 1 (h1) | Header 2 (h2)
 * Variants: Theme=Default|Inverted
 */
export function Header({
  level = "h2",
  variant = "default",
  heading,
  gradientText,
  gradient = "var(--brand-gradient-team)",
  children,
  className,
}: HeaderProps) {
  const Tag = level;
  const isInverted = variant === "inverted";
  const textColor = isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]";

  return (
    <div
      className={cn(
        "w-full flex flex-col bg-[var(--background)]",
        isInverted && "bg-[var(--inverted-background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-huge)",
        paddingTop: "var(--container-padding-normal)",
        paddingBottom: "var(--container-padding-normal)",
        gap: "var(--container-padding-normal)",
      }}
    >
      {heading && (
        <Tag className={cn(levelStyles[level], textColor)}>
          {heading}
        </Tag>
      )}
      {gradientText && (
        <span
          className={cn(levelStyles[level], "bg-clip-text text-transparent")}
          style={{ backgroundImage: gradient }}
        >
          {gradientText}
        </span>
      )}
      {children}
    </div>
  );
}
