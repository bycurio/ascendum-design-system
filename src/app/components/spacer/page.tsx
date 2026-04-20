import Link from "next/link";
import { Spacer } from "@/components/content-blocks/Spacer";

export default function SpacerPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Spacer
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Full-width vertical rhythm spacer. Height is controlled by design tokens — never
        hardcode pixel values. Use between content blocks to maintain consistent section spacing.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Sizes
        </h2>
        <div className="flex flex-col border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          {(["small", "normal", "large"] as const).map((size) => (
            <div key={size} className="flex items-center" style={{ gap: "var(--container-padding-normal)" }}>
              <div className="shrink-0 w-32 pl-[var(--container-padding-small)]">
                <span className="font-bold text-[14px] tracking-[-0.02em] opacity-50 capitalize">{size}</span>
              </div>
              <div className="flex-1 border-l border-[var(--text)] border-opacity-10">
                <Spacer size={size} />
              </div>
              <div className="shrink-0 pr-[var(--container-padding-small)]">
                <span className="font-mono text-[12px] opacity-40">
                  {size === "small" ? "32px" : size === "normal" ? "48px" : "96px"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted (dark background)
        </h2>
        <div className="flex flex-col overflow-hidden rounded-[var(--container-radius)]">
          <Spacer size="normal" variant="inverted" />
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 200px 140px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["size",    `"small" | "normal" | "large"`,  `"large"`,   "Height: 32px / 48px / 96px (desktop)."],
            ["variant", `"default" | "inverted"`,         `"default"`, "Fill color — matches the surrounding section."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 200px 140px 1fr" }}>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Spacer
// Variant: Size=Small|Normal|Large × Theme=Default|Inverted

<Spacer size="large" />
<Spacer size="normal" variant="inverted" />`}</code>
        </div>
      </section>
    </div>
  );
}
