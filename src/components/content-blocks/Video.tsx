"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type VideoVariant = "default" | "inverted";

export interface VideoProps {
  variant?: VideoVariant;
  /** Poster image URL shown before play */
  poster?: string;
  /** Video source URL */
  src?: string;
  /** Embed URL (YouTube/Vimeo) — shown in iframe if no src */
  embedUrl?: string;
  /** Whether to show the play button overlay */
  showPlayIcon?: boolean;
  className?: string;
}

/**
 * Ascendum Content Block / Video
 *
 * 16:9 aspect ratio video block with optional play overlay.
 * Accepts a direct video src or embed URL.
 *
 * Figma: Components → Content Block/Video
 * Variants: PlayIcon=True|False
 */
export function Video({
  variant = "default",
  poster,
  src,
  embedUrl,
  showPlayIcon = true,
  className,
}: VideoProps) {
  const [playing, setPlaying] = useState(false);
  const isInverted = variant === "inverted";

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
      }}
    >
      <div
        className="relative w-full overflow-hidden rounded-[var(--container-radius)]"
        style={{ aspectRatio: "16 / 9" }}
      >
        {playing && embedUrl ? (
          <iframe
            src={`${embedUrl}?autoplay=1`}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; fullscreen"
            title="Video"
          />
        ) : playing && src ? (
          <video
            src={src}
            poster={poster}
            autoPlay
            controls
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <>
            {poster && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={poster}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            {!poster && (
              <div className="absolute inset-0 bg-[var(--container-fill)]" />
            )}
            {showPlayIcon && (
              <button
                onClick={() => setPlaying(true)}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-24 overflow-hidden transition-transform hover:scale-105"
                aria-label="Play video"
              >
                <svg viewBox="0 0 96 96" fill="none" className="size-full">
                  <circle cx="48" cy="48" r="48" fill="white" fillOpacity="0.9" />
                  <path d="M38 32L68 48L38 64V32Z" fill="var(--brand-midnight)" />
                </svg>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
