import Link from "next/link";
import { Quote } from "@/components/content-blocks/Quote";

const sampleQuote = "Technology should amplify human potential, not replace human judgment.";

export default function QuotePage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Quote
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Blockquote with a 5px left rule. Two scale options — H1 (56px) or H2 (40px).
        Rule colour tokens: <code className="font-mono">var(--quote-line)</code> and{" "}
        <code className="font-mono">var(--inverted-quote-line)</code>.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          H1 scale — Default
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Quote
            size="h1"
            quote={sampleQuote}
            authorName="Jane Smith"
            authorTitle="Chief Technology Officer"
            authorCompany="Ascendum"
          />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          H1 scale — Inverted
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <Quote
            size="h1"
            variant="inverted"
            quote={sampleQuote}
            authorName="Jane Smith"
            authorTitle="Chief Technology Officer"
            authorCompany="Ascendum"
          />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          H2 scale
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Quote
            size="h2"
            quote={sampleQuote}
            authorName="Jane Smith"
            authorTitle="Chief Technology Officer"
          />
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 180px 120px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["quote",         "string",                       "required",  "The quote text."],
            ["size",          `"h1" | "h2"`,                 `"h2"`,      "Visual scale — 56px or 40px."],
            ["variant",       `"default" | "inverted"`,       `"default"`, "Light or dark background context."],
            ["authorName",    "string",                        "—",         "Bold cite line."],
            ["authorTitle",   "string",                        "—",         "Role or title below the name."],
            ["authorCompany", "string",                        "—",         "Company line below the title."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 180px 120px 1fr" }}>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Quote
// Variant: Size=H1|H2 × Theme=Default|Inverted

<Quote
  size="h2"
  quote="Technology should amplify human potential."
  authorName="Jane Smith"
  authorTitle="CTO, Ascendum"
/>`}</code>
        </div>
      </section>
    </div>
  );
}
