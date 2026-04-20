import Link from "next/link";
import { NavigationBar } from "@/components/layout/NavigationBar";

export default function NavigationBarPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Navigation Bar
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Full-width sticky nav. Logo left, nav links + CTA right. Padding bound to{" "}
        <code className="font-mono">var(--container-padding-large)</code> horizontal,{" "}
        <code className="font-mono">var(--container-padding-small)</code> vertical.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Default (light background)
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)] border border-[var(--text)] border-opacity-10">
          <NavigationBar />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted (dark background)
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <NavigationBar variant="inverted" />
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "180px 220px 120px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["variant",   `"default" | "inverted"`, `"default"`, "Visual theme — light or dark section."],
            ["navItems",  "NavItem[]",               "3 items",  "Array of { label, href } link objects."],
            ["ctaLabel",  "string",                  `"Connect"`, "CTA button label."],
            ["onCtaClick","() => void",              "—",         "CTA click handler."],
            ["rightSlot", "ReactNode",               "—",         "Override the entire right section with a custom slot."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "180px 220px 120px 1fr" }}>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Navigation Bar
// Variant: Theme=Default|Inverted

<NavigationBar variant="default" ctaLabel="Connect" />
<NavigationBar variant="inverted" ctaLabel="Connect" />`}</code>
        </div>
      </section>
    </div>
  );
}
