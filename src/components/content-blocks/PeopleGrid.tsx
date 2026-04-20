import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PeopleGridVariant = "default" | "inverted";

export interface PersonCard {
  photo?: ReactNode;
  name: string;
  title?: string;
  department?: "digital" | "talent" | "mortgages" | "products";
}

export interface PeopleGridProps {
  variant?: PeopleGridVariant;
  people: PersonCard[];
  className?: string;
}

const deptColors: Record<string, string> = {
  digital:   "var(--brand-dept-digital)",
  talent:    "var(--brand-dept-talent)",
  mortgages: "var(--brand-dept-mortgages)",
  products:  "var(--brand-dept-products)",
};

/**
 * Ascendum Content Block / People Grid
 *
 * Grid of person cards with photo, name, title, and optional department
 * accent colour. Columns responsive via CSS tokens.
 *
 * Figma: Components → Content Block/People Grid
 * Variants: Theme=Default|Inverted
 */
export function PeopleGrid({ variant = "default", people, className }: PeopleGridProps) {
  const isInverted = variant === "inverted";
  const textColor = isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]";

  return (
    <div
      className={cn(
        "w-full flex flex-wrap content-start",
        isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
        gap: "var(--columns-gap)",
      }}
    >
      {people.map((person, i) => (
        <div
          key={i}
          className="flex flex-col"
          style={{
            width: "var(--columns-three)",
            gap: "var(--container-padding-small)",
          }}
        >
          {/* Photo */}
          <div
            className="w-full overflow-hidden rounded-[var(--container-radius)] bg-[var(--container-fill)]"
            style={{ aspectRatio: "1 / 1" }}
          >
            {person.photo ?? (
              <div className="w-full h-full flex items-center justify-center opacity-20">
                <svg viewBox="0 0 64 64" fill="currentColor" className="size-16">
                  <circle cx="32" cy="24" r="12" />
                  <path d="M8 56c0-13.255 10.745-24 24-24s24 10.745 24 24H8z" />
                </svg>
              </div>
            )}
          </div>
          {/* Info */}
          <div
            className={cn("flex flex-col", textColor)}
            style={{ gap: "var(--container-padding-extra-tiny)" }}
          >
            {person.department && (
              <div
                className="w-8 h-1 rounded-full"
                style={{ backgroundColor: deptColors[person.department] }}
              />
            )}
            <p className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em]">
              {person.name}
            </p>
            {person.title && (
              <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70">
                {person.title}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
