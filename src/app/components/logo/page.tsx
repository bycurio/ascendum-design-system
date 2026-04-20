import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function LogoPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Logo
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        SVG logomark. <strong>Full</strong> (215×48) renders mark + wordmark.
        <strong> Compact</strong> (32×32) renders mark only. Fill colour is bound to
        {" "}<code className="font-mono">var(--text)</code> or{" "}
        <code className="font-mono">var(--inverted-text)</code> — never hardcoded.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Full — on light background
        </h2>
        <div className="flex items-center p-[var(--container-padding-normal)] bg-[var(--background)] border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-large)" }}>
          <Logo size="full" />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Full — on dark background (inverted)
        </h2>
        <div className="flex items-center p-[var(--container-padding-normal)] bg-[var(--inverted-background)] rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-large)" }}>
          <Logo size="full" inverted />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Compact
        </h2>
        <div className="flex items-center p-[var(--container-padding-normal)] bg-[var(--background)] border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-normal)" }}>
          <Logo size="compact" />
          <div className="p-3 bg-[var(--inverted-background)] rounded-lg">
            <Logo size="compact" inverted />
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 160px 140px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["size",     `"full" | "compact"`, `"full"`,  "Full includes wordmark. Compact is mark only."],
            ["inverted", "boolean",             "false",   "Use on dark backgrounds. Switches fill to inverted-text."],
            ["className","string",              "—",       "Extra CSS classes passed to the SVG element."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 160px 140px 1fr" }}>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Logo
// Variant: Size=Full|Compact × Variant=Default|Inverted

<Logo size="full" />
<Logo size="compact" inverted />`}</code>
        </div>
      </section>
    </div>
  );
}
