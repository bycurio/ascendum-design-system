import Link from "next/link";
import { TextOnMedia } from "@/components/content-blocks/TextOnMedia";

export default function TextOnMediaPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Text on Media
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        A text-overlay banner — typically a dark caption below or over a media element.
        Body is Bold 20px, constrained to{" "}
        <code className="font-mono">var(--columns-two)</code> (571px). The{" "}
        <code className="font-mono">media</code> prop renders absolutely behind the text.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted (most common use)
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <TextOnMedia
            variant="inverted"
            body="Designed by our award-winning team of engineers, strategists, and designers working together."
          />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Default
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 overflow-hidden rounded-[var(--container-radius)]">
          <TextOnMedia
            variant="default"
            body="Designed by our award-winning team of engineers, strategists, and designers working together."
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
            ["body",    "ReactNode",               "required",   "Caption text rendered at Bold 20px."],
            ["variant", `"default" | "inverted"`,  `"inverted"`, "Background fill."],
            ["media",   "ReactNode",               "—",          "Renders behind text as absolute fill."],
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Text on Media
// Variant: Theme=Default|Inverted

<TextOnMedia
  variant="inverted"
  body="Designed by our award-winning team."
/>`}</code>
        </div>
      </section>
    </div>
  );
}
