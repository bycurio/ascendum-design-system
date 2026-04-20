import { cn } from "@/lib/utils";

export type MapVariant = "default" | "inverted";

export interface MapProps {
  variant?: MapVariant;
  /** Google Maps or similar embed URL */
  embedUrl?: string;
  /** Fallback label if no embedUrl */
  label?: string;
  className?: string;
}

/**
 * Ascendum Content Block / Map
 *
 * Full-width map embed with optional label overlay.
 *
 * Figma: Components → Content Block/Map
 * Variants: Theme=Default|Inverted
 */
export function Map({ variant = "default", embedUrl, label = "Map", className }: MapProps) {
  const isInverted = variant === "inverted";

  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]",
        className
      )}
      style={{
        paddingLeft: "var(--container-padding-large)",
        paddingRight: "var(--container-padding-large)",
      }}
    >
      <div
        className="w-full overflow-hidden rounded-[var(--container-radius)]"
        style={{ aspectRatio: "16 / 6" }}
      >
        {embedUrl ? (
          <iframe
            src={embedUrl}
            className="w-full h-full border-0"
            title={label}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="w-full h-full bg-[var(--container-fill)] flex items-center justify-center">
            <p className="font-bold text-[20px] text-[var(--text)] opacity-30">{label}</p>
          </div>
        )}
      </div>
    </div>
  );
}
