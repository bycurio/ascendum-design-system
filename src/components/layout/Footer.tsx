import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

export type FooterVariant = "default" | "inverted";

interface FooterLink {
  label: string;
  href?: string;
}

export interface FooterProps {
  variant?: FooterVariant;
  links?: FooterLink[];
  copyright?: string;
  className?: string;
}

function SocialIcon({ name }: { name: "instagram" | "linkedin" | "x" | "youtube" }) {
  const paths: Record<string, string> = {
    instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    linkedin:  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    x:         "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.74-8.865L2.25 2.25H9.08l4.214 5.578 4.95-5.578zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    youtube:   "M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z",
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-label={name} role="img">
      <path d={paths[name]} />
    </svg>
  );
}

const defaultLinks: FooterLink[] = [
  { label: "Ascendum", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Digital", href: "/digital" },
  { label: "Talent", href: "/talent" },
  { label: "Mortgages", href: "/mortgages" },
  { label: "Accounting", href: "/accounting" },
  { label: "0365", href: "/0365" },
  { label: "Careers", href: "/careers" },
  { label: "News", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

/**
 * Ascendum Footer
 *
 * Two-row footer: top row has nav links + social icons, bottom row has
 * logo, copyright, legal links, and parent company credit.
 *
 * Figma: Components → Footer
 * Variants: Theme=Default|Inverted
 */
export function Footer({
  variant = "default",
  links = defaultLinks,
  copyright = "©️ Copyright 2008 - 2023 Ascendum",
  className,
}: FooterProps) {
  const isInverted = variant === "inverted";

  const topBg = isInverted ? "bg-[var(--inverted-background)]" : "bg-[var(--background)]";
  const topText = isInverted ? "text-[var(--inverted-text)]" : "text-[var(--text)]";
  const bottomText = "text-[var(--inverted-text)]";

  return (
    <footer className={cn("w-full overflow-hidden", className)}>
      {/* Top row — nav links + socials */}
      <div
        className={cn("flex items-center justify-between", topBg)}
        style={{
          paddingLeft: "var(--container-padding-large)",
          paddingRight: "var(--container-padding-large)",
          paddingTop: "var(--container-padding-small)",
          paddingBottom: "var(--container-padding-small)",
        }}
      >
        <div
          className={cn("flex items-center font-bold text-[14px] leading-[1.3] tracking-[-0.02em] whitespace-nowrap flex-wrap", topText)}
          style={{ gap: "var(--container-padding-small)" }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href ?? "#"}
              className="transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div
          className={cn("flex items-center shrink-0", topText)}
          style={{ gap: "var(--container-padding-small)" }}
        >
          {(["instagram", "linkedin", "x", "youtube"] as const).map((icon) => (
            <a key={icon} href="#" className="transition-opacity hover:opacity-70">
              <SocialIcon name={icon} />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom row — dark bar */}
      <div
        className="flex items-center justify-between bg-[var(--inverted-background)]"
        style={{
          paddingLeft: "var(--container-padding-large)",
          paddingRight: "var(--container-padding-large)",
          paddingTop: "var(--container-padding-small)",
          paddingBottom: "var(--container-padding-small)",
        }}
      >
        <div
          className={cn("flex items-center", bottomText)}
          style={{ gap: "var(--container-padding-small)" }}
        >
          <Logo size="compact" inverted className="size-8 shrink-0" />
          <span className="text-[14px] font-normal leading-[1.3] tracking-[-0.02em] whitespace-nowrap">
            {copyright}
          </span>
          <span className="text-[14px] font-normal leading-[1.3] tracking-[-0.02em] whitespace-nowrap">
            All rights reserved
          </span>
          <a href="#" className="text-[14px] font-bold leading-[1.3] tracking-[-0.02em] whitespace-nowrap hover:opacity-70">
            Terms of Use
          </a>
          <a href="#" className="text-[14px] font-bold leading-[1.3] tracking-[-0.02em] whitespace-nowrap hover:opacity-70">
            Privacy &amp; Trademarks
          </a>
        </div>
        <div className={cn("flex items-center shrink-0", bottomText)} style={{ gap: "var(--container-padding-small)" }}>
          <span className="text-[14px] font-normal leading-[1.3] tracking-[-0.02em] whitespace-nowrap">
            A Vora Ventures company
          </span>
        </div>
      </div>
    </footer>
  );
}
