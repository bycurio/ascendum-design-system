import Link from "next/link";
import { Showcase } from "@/components/content-blocks/Showcase";

const mediaPlaceholder = (
  <div className="w-full h-full min-h-[360px] bg-[var(--brand-mid-grey)] opacity-20 rounded-[var(--container-radius)]" />
);

export default function ShowcasePage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Showcase
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Feature section with text + media split at full container width. Text block width is{" "}
        <code className="font-mono">var(--columns-two)</code> (571px). Media fills the
        remaining space with <code className="font-mono">flex-1</code>. Toggle{" "}
        <code className="font-mono">mediaLeft</code> to swap sides.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Media Right (default)
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Showcase
            tag="Digital Solutions"
            heading="Intelligent platforms that scale."
            body="We build digital infrastructure that grows with your business — from APIs to applications."
            media={mediaPlaceholder}
          />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Media Left
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Showcase
            tag="Business Processes"
            heading="Operations that compound over time."
            body="Streamline with intelligent automation, integrated workflows, and data-driven decisions."
            media={mediaPlaceholder}
            mediaLeft
          />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <Showcase
            variant="inverted"
            tag="Talent"
            heading="People at the centre of everything."
            body="We connect businesses with the talent that drives transformation — at every level."
            media={<div className="w-full h-full min-h-[360px] bg-[var(--brand-mid-grey)] opacity-10 rounded-[var(--container-radius)]" />}
          />
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 200px 120px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["variant",   `"default" | "inverted"`, `"default"`, "Background theme."],
            ["tag",       "string",                 "—",         "Small uppercase label above the heading."],
            ["heading",   "string",                 "—",         "H2-scale heading (40px bold)."],
            ["body",      "ReactNode",              "—",         "Body paragraph."],
            ["media",     "ReactNode",              "—",         "Image or illustration — fills remaining width."],
            ["mediaLeft", "boolean",                "false",     "Place media on the left instead of the right."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 200px 120px 1fr" }}>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Showcase
// Variant: Theme=Default|Inverted × MediaPosition=Left|Right

<Showcase
  tag="Digital Solutions"
  heading="Intelligent platforms that scale."
  body="We build digital infrastructure that grows."
  media={<img src="…" alt="" />}
  mediaLeft={false}
/>`}</code>
        </div>
      </section>
    </div>
  );
}
