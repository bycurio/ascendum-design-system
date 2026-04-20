import Link from "next/link";
import { LetsConnect } from "@/components/content-blocks/LetsConnect";

export default function LetsConnectPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Let's Connect
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        CTA block with a dark rounded card, large heading, gradient accent line, and a
        right-aligned arrow. Used at the bottom of case studies and landing sections.
        Card always uses <code className="font-mono">var(--inverted-background)</code>;
        outer background switches with variant.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Default
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <LetsConnect />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted (dark outer background)
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <LetsConnect variant="inverted" />
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 200px 160px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["variant",      `"default" | "inverted"`,  `"default"`,              "Outer background — matches surrounding section."],
            ["heading",      "string",                  `"Ready to develop…"`,    "First line of the CTA."],
            ["gradientText", "string",                  `"Let's Connect"`,        "Second line with gradient fill."],
            ["gradient",     "string",                  "team gradient",          "CSS gradient override."],
            ["href",         "string",                  `"/contact"`,             "Arrow link destination."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 200px 160px 1fr" }}>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Let's Connect
// Variant: Theme=Default|Inverted

<LetsConnect
  heading="Ready to develop beyond?"
  gradientText="Let's Connect"
  href="/contact"
/>`}</code>
        </div>
      </section>
    </div>
  );
}
