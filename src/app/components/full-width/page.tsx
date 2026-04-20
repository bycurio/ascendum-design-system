import Link from "next/link";
import { FullWidth } from "@/components/content-blocks/FullWidth";

const heading = "From concept to production at scale.";
const body = "We partner with organisations to build technology that works — infrastructure that scales, interfaces people love, and processes that compound over time.";
const mediaPlaceholder = <div className="w-full h-full bg-[var(--brand-mid-grey)] opacity-20" />;

export default function FullWidthPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Full Width
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Edge-to-edge section with four layout options. Text column width is{" "}
        <code className="font-mono">var(--full-width-half-width)</code> (683px desktop).
        Media fills the remaining half. Default variant is inverted (dark) as used on ascendum.com.
      </p>

      {[
        { layout: "text-left" as const,  label: "Text Left" },
        { layout: "text-right" as const, label: "Text Right" },
        { layout: "text-only" as const,  label: "Text Only" },
        { layout: "media-only" as const, label: "Media Only" },
      ].map(({ layout, label }) => (
        <section key={layout} className="mb-[var(--container-padding-large)]">
          <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
            {label}
          </h2>
          <div className="overflow-hidden rounded-[var(--container-radius)]">
            <FullWidth
              variant="inverted"
              layout={layout}
              heading={layout !== "media-only" ? heading : undefined}
              body={layout !== "media-only" ? body : undefined}
              media={layout !== "text-only" ? mediaPlaceholder : undefined}
            />
          </div>
        </section>
      ))}

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 260px 120px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["variant", `"default" | "inverted"`,                              `"inverted"`,    "Background theme."],
            ["layout",  `"text-left" | "text-right" | "text-only" | "media-only"`, `"text-left"`, "Content arrangement."],
            ["heading", "string",                                              "—",              "H2-scale heading."],
            ["body",    "ReactNode",                                           "—",              "Body text or elements."],
            ["media",   "ReactNode",                                           "—",              "Image, video, or illustration."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 260px 120px 1fr" }}>
              <code className="font-mono font-bold">{prop}</code>
              <code className="font-mono opacity-60">{type}</code>
              <code className="font-mono opacity-40">{def}</code>
              <span className="opacity-70">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-[var(--container-padding-large)]">
        <div className="bg-[var(--inverted-background)] text-[var(--inverted-text)] p-[var(--container-padding-normal)]"
          style={{ borderRadius: "var(--container-radius)" }}>
          <p className="font-bold text-[18px] leading-[1.3] tracking-[-0.02em] mb-[var(--container-padding-extra-tiny)]">
            Figma Code Connect
          </p>
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Full Width
// Variant: Theme=Default|Inverted × Layout=Text Left|Text Right|Text Only|Media Only

<FullWidth
  variant="inverted"
  layout="text-left"
  heading="From concept to production."
  body="We build technology that works."
  media={<img src="…" alt="" />}
/>`}</code>
        </div>
      </section>
    </div>
  );
}
