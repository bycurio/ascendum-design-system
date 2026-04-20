import { cn } from "@/lib/utils";

export type LetsConnectVariant = "default" | "inverted";

export interface LetsConnectProps {
  variant?: LetsConnectVariant;
  heading?: string;
  /** Gradient accent line below heading. */
  gradientText?: string;
  gradient?: string;
  href?: string;
  className?: string;
}

/**
 * Ascendum Content Block / Let's Connect
 *
 * CTA block with a dark rounded container, large heading, gradient
 * accent text, and an arrow link. Used at the bottom of case studies.
 *
 * Figma: Components → Content Block/Let's Connect
 * Variants: Theme=Default|Inverted
 */
export function LetsConnect({
  variant = "default",
  heading = "Ready to develop beyond?",
  gradientText = "Let's Connect",
  gradient = "var(--brand-gradient-team)",
  href = "/contact",
  className,
}: LetsConnectProps) {
  const isInverted = variant === "inverted";

  return (
    <div
      className={cn(
        "w-full flex flex-col items-start overflow-hidden",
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
      <div
        className="relative w-full bg-[var(--inverted-background)] overflow-hidden"
        style={{
          borderRadius: "var(--container-radius)",
          padding: "var(--container-padding-normal)",
          maxWidth: "var(--container-width)",
        }}
      >
        <p
          className="font-bold text-[40px] leading-none tracking-[-0.02em] text-[var(--inverted-text)]"
        >
          {heading}
        </p>
        <p
          className="font-bold text-[40px] leading-none tracking-[-0.02em] bg-clip-text text-transparent mt-0"
          style={{ backgroundImage: gradient }}
        >
          {gradientText}
        </p>

        {/* Arrow */}
        <a
          href={href}
          className="absolute right-[var(--container-padding-normal)] top-1/2 -translate-y-1/2 size-12 flex items-center justify-center overflow-hidden transition-transform hover:translate-x-1"
          aria-label="Connect"
        >
          <svg viewBox="0 0 40 28" fill="none" className="w-10">
            <path
              d="M0 14H36M26 4L38 14L26 24"
              stroke="var(--inverted-text)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
