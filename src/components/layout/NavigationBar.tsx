import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export type NavigationBarVariant = "default" | "inverted";

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export interface NavigationBarProps {
  /** Visual theme. Matches the page section it sits in. */
  variant?: NavigationBarVariant;
  navItems?: NavItem[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  className?: string;
  /** Slot for a custom right section override */
  rightSlot?: ReactNode;
}

/**
 * Ascendum Navigation Bar
 *
 * Full-width sticky nav. Logo left, nav links + CTA button right.
 * Default (light) and inverted (dark) variants.
 *
 * Figma: Components → Navigation Bar
 * Variants: Theme=Default|Inverted
 */
export function NavigationBar({
  variant = "default",
  navItems = [
    { label: "Digital Solutions" },
    { label: "Business Processes" },
    { label: "News" },
  ],
  ctaLabel = "Connect",
  onCtaClick,
  className,
  rightSlot,
}: NavigationBarProps) {
  const isInverted = variant === "inverted";

  return (
    <nav
      className={cn(
        "w-full flex items-center justify-between z-50",
        isInverted
          ? "bg-[var(--inverted-background)]"
          : "bg-[var(--background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
        paddingTop: "var(--container-padding-small)",
        paddingBottom: "var(--container-padding-small)",
      }}
    >
      <Logo
        size="full"
        inverted={isInverted}
        className="h-8 shrink-0"
      />

      {rightSlot ?? (
        <div
          className="flex items-center"
          style={{ gap: "var(--container-padding-normal)" }}
        >
          {navItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <a
                href={item.href ?? "#"}
                className={cn(
                  "font-bold text-[20px] leading-[1.3] tracking-[-0.01em] whitespace-nowrap",
                  "transition-opacity hover:opacity-70",
                  isInverted
                    ? "text-[var(--inverted-text)]"
                    : "text-[var(--link)]"
                )}
              >
                {item.label}
              </a>
              {item.children && (
                <svg
                  width="8"
                  height="6"
                  viewBox="0 0 8 6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1L4 4L7 1"
                    stroke={isInverted ? "var(--inverted-icon)" : "var(--icon)"}
                    strokeWidth="1.5"
                  />
                </svg>
              )}
            </div>
          ))}

          <Button
            variant={isInverted ? "primary" : "primary"}
            label={ctaLabel}
            onClick={onCtaClick}
          />
        </div>
      )}
    </nav>
  );
}
