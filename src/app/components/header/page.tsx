import Link from "next/link";
import { Header } from "@/components/content-blocks/Header";

export default function HeaderPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Header
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Section headings at three scale levels. Supports an optional gradient text line — used
        for client or project names. Left padding{" "}
        <code className="font-mono">var(--container-padding-large)</code>, right padding{" "}
        <code className="font-mono">var(--container-padding-huge)</code>.
      </p>

      {[
        { level: "h1" as const, label: "H1 — 56px" },
        { level: "h2" as const, label: "H2 — 40px" },
        { level: "h3" as const, label: "H3 — 20px" },
      ].map(({ level, label }) => (
        <section key={level} className="mb-[var(--container-padding-large)]">
          <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
            {label}
          </h2>
          <div className="flex flex-col border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden"
            style={{ gap: 0 }}>
            <Header level={level} heading="Develop Beyond" gradientText={level !== "h3" ? "With Ascendum" : undefined} />
            <Header level={level} variant="inverted" heading="Develop Beyond" gradientText={level !== "h3" ? "With Ascendum" : undefined} />
          </div>
        </section>
      ))}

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
            ["level",        `"h1" | "h2" | "h3"`,           `"h2"`,      "Heading level and visual size."],
            ["variant",      `"default" | "inverted"`,        `"default"`, "Light or dark background context."],
            ["heading",      "string",                         "—",         "Plain text heading."],
            ["gradientText", "string",                         "—",         "Optional second line with gradient fill."],
            ["gradient",     "string",                         "team",      "CSS gradient override for gradientText."],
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Header
// Variant: Level=H1|H2|H3 × Theme=Default|Inverted

<Header level="h1" heading="Develop Beyond" gradientText="With Ascendum" />
<Header level="h2" variant="inverted" heading="Our Approach" />`}</code>
        </div>
      </section>
    </div>
  );
}
