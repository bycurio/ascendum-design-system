import Link from "next/link";
import { Columns } from "@/components/content-blocks/Column";

const items2 = [
  {
    title: "Digital Solutions",
    body: "We build scalable technology platforms that drive measurable business outcomes across every industry.",
  },
  {
    title: "Business Processes",
    body: "Streamline operations with intelligent automation, integrated workflows, and data-driven decision tools.",
  },
];

const items3 = [
  { title: "Strategy",     body: "From discovery to roadmap — we align technology investment with business goals." },
  { title: "Engineering",  body: "Full-stack development, cloud infrastructure, and API integration at scale." },
  { title: "Design",       body: "UX research, design systems, and accessible interfaces your users will love." },
];

export default function ColumnsPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Columns
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Responsive column grid — 1 to 6 columns. Each item can have an optional icon,
        title (Bold 18px), and body (Regular 18px). Column widths use{" "}
        <code className="font-mono">var(--columns-one)</code> through{" "}
        <code className="font-mono">var(--columns-six)</code> tokens.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          2 Columns
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Columns columns={2} items={items2} />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          3 Columns
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Columns columns={3} items={items3} />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <Columns columns={2} variant="inverted" items={items2} />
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
            ["columns", "1 | 2 | 3 | 4 | 5 | 6",          "2",         "Number of columns. Controls --columns-* token."],
            ["variant", `"default" | "inverted"`,           `"default"`, "Light or dark background."],
            ["items",   "ColumnItem[]",                     "required",  "Array of { icon?, title?, body, media? }."],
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Columns
// Variant: Columns=2|3 × Theme=Default|Inverted

<Columns columns={3} items={[
  { title: "Strategy", body: "Align technology with business goals." },
  { title: "Engineering", body: "Full-stack development at scale." },
  { title: "Design", body: "Accessible interfaces your users love." },
]} />`}</code>
        </div>
      </section>
    </div>
  );
}
