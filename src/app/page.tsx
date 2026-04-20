import Link from "next/link";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Footer } from "@/components/layout/Footer";

const sections = [
  {
    title: "Foundations",
    accent: "#de4b54",
    items: [
      { label: "Color",      href: "/foundations/color",      description: "Brand primitives and semantic tokens for light/dark modes." },
      { label: "Typography", href: "/foundations/typography",  description: "Barlow type scale — Desktop H1 → Footnote." },
      { label: "Spacing",    href: "/foundations/spacing",     description: "Container padding, column grid, and sizing tokens." },
      { label: "Shadows",    href: "/foundations/shadows",     description: "Layered drop shadow system." },
    ],
  },
  {
    title: "UI Components",
    accent: "#ca86ff",
    items: [
      { label: "Button",  href: "/components/button",  description: "Outlined CTA button. Primary and inverted variants." },
      { label: "Field",   href: "/components/field",   description: "Text, email, and textarea inputs with label + error states." },
      { label: "Logo",    href: "/components/logo",    description: "Full and compact logomark." },
    ],
  },
  {
    title: "Layout",
    accent: "#89cff0",
    items: [
      { label: "Navigation Bar", href: "/components/navigation-bar", description: "Sticky top nav with logo, links, and CTA." },
      { label: "Footer",         href: "/components/footer",         description: "Two-row footer with nav links, socials, and legal." },
    ],
  },
  {
    title: "Content Blocks",
    accent: "#bbb5b1",
    items: [
      { label: "Header",        href: "/components/header",        description: "H1 / H2 section headings with optional gradient text." },
      { label: "Columns",       href: "/components/columns",       description: "1–6 column grid with icon, title, and body." },
      { label: "Quote",         href: "/components/quote",         description: "Blockquote with left rule and attribution." },
      { label: "Full Width",    href: "/components/full-width",    description: "Edge-to-edge text + media section." },
      { label: "Text on Media", href: "/components/text-on-media", description: "Dark caption banner over media." },
      { label: "Video",         href: "/components/video",         description: "16:9 video block with play overlay." },
      { label: "Let's Connect", href: "/components/lets-connect",  description: "CTA block with gradient headline." },
      { label: "Showcase",      href: "/components/showcase",      description: "Feature section with text + media split." },
      { label: "People Grid",   href: "/components/people-grid",   description: "Team member card grid." },
      { label: "Map",           href: "/components/map",           description: "Embedded map block." },
      { label: "Spacer",        href: "/components/spacer",        description: "Vertical rhythm spacer using design tokens." },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      <NavigationBar rightSlot={<></>} />

      {/* ── Hero ── */}
      <section
        className="relative flex flex-col overflow-hidden"
        style={{
          minHeight: "80vh",
          background:
            "radial-gradient(ellipse 55% 60% at 4% 110%, rgba(222,75,84,0.14) 0%, transparent 65%), var(--brand-midnight)",
          color: "var(--brand-milkyway)",
          padding: "clamp(32px, 5vw, 96px)",
        }}
      >
        {/* Top meta bar */}
        <div
          className="flex justify-between items-center"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(245,245,245,0.38)",
            paddingBottom: "clamp(24px, 4vw, 56px)",
            borderBottom: "1px solid rgba(245,245,245,0.1)",
            animation: "fadeIn 0.7s ease forwards",
          }}
        >
          <span>Ascendum · Design System</span>
          <span>V1 · 2026</span>
        </div>

        {/* Giant type */}
        <div
          className="flex-1 flex flex-col justify-center"
          style={{ paddingTop: "clamp(32px, 5vw, 80px)", paddingBottom: "clamp(32px, 5vw, 80px)" }}
        >
          <h1
            style={{
              fontSize: "clamp(72px, 13vw, 172px)",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "var(--brand-milkyway)",
              animation: "fadeUp 0.7s ease 0.1s forwards",
              opacity: 0,
            }}
          >
            Design
          </h1>
          <h1
            style={{
              fontSize: "clamp(72px, 13vw, 172px)",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              paddingBottom: "0.2em",
              backgroundImage: "var(--brand-gradient-team)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              animation: "fadeUp 0.7s ease 0.22s forwards",
              opacity: 0,
            }}
          >
            System.
          </h1>
        </div>

        {/* Bottom: tagline + stats */}
        <div
          className="flex flex-wrap justify-between items-end gap-8"
          style={{
            borderTop: "1px solid rgba(245,245,245,0.1)",
            paddingTop: "clamp(24px, 3vw, 40px)",
            animation: "fadeIn 0.9s ease 0.45s forwards",
            opacity: 0,
          }}
        >
          <p
            style={{
              maxWidth: "460px",
              fontSize: "16px",
              lineHeight: 1.6,
              letterSpacing: "-0.02em",
              color: "rgba(245,245,245,0.5)",
            }}
          >
            Token-driven component library with 1:1 Figma parity via Code
            Connect. Code is the source of truth — Figma mirrors it.
          </p>

          <div className="flex gap-10">
            {[
              { value: "18", label: "Components" },
              { value: "40+", label: "Tokens" },
              { value: "2", label: "Modes" },
            ].map(({ value, label }) => (
              <div key={label} className="text-right">
                <div
                  style={{
                    fontSize: "clamp(28px, 3vw, 44px)",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                    color: "var(--brand-milkyway)",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "9px",
                    letterSpacing: "0.13em",
                    textTransform: "uppercase",
                    color: "rgba(245,245,245,0.38)",
                    marginTop: "6px",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Component Index ── */}
      <main
        className="flex-1 flex flex-col"
        style={{
          padding: "var(--container-padding-large)",
          gap: "var(--container-padding-large)",
        }}
      >
        {sections.map((section, i) => (
          <div key={section.title}>
            {/* Section header */}
            <div
              className="flex items-center gap-4"
              style={{
                paddingBottom: "16px",
                borderBottom: "1px solid var(--brand-mid-grey)",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: "var(--text)",
                  opacity: 0.3,
                  minWidth: "22px",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: section.accent,
                  flexShrink: 0,
                }}
              />
              <h2
                className="flex-1"
                style={{
                  fontWeight: 700,
                  fontSize: "20px",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.2,
                  color: "var(--text)",
                }}
              >
                {section.title}
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  color: "var(--text)",
                  opacity: 0.3,
                }}
              >
                {section.items.length}
              </span>
            </div>

            {/* Cards */}
            <div
              className="grid"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: "12px",
              }}
            >
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between transition-colors duration-200 hover:bg-[var(--brand-midnight)] hover:text-[var(--brand-milkyway)]"
                  style={{
                    padding: "24px",
                    border: "1px solid var(--brand-mid-grey)",
                    borderLeft: `3px solid ${section.accent}`,
                    minHeight: "128px",
                  }}
                >
                  <div>
                    <span
                      className="font-bold block transition-colors duration-200"
                      style={{
                        fontSize: "18px",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="block mt-2 opacity-55 group-hover:opacity-60 transition-opacity duration-200"
                      style={{
                        fontSize: "13px",
                        lineHeight: 1.5,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {item.description}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-between items-end">
                    <span
                      className="opacity-60 group-hover:opacity-0 transition-opacity duration-200"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "9px",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: section.accent,
                      }}
                    >
                      {section.title}
                    </span>
                    <span
                      className="opacity-25 group-hover:opacity-70 transition-opacity duration-200"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "14px",
                      }}
                    >
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </main>

      <Footer />
    </>
  );
}
