import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ButtonPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Button
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Sharp-cornered outlined button. Filled on hover. Inverted variant for dark section backgrounds.
        Radius = 0, padding = <code className="font-mono">var(--button-padding)</code>.
      </p>

      {/* Primary variant */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Primary (on light background)
        </h2>
        <div
          className="flex items-center flex-wrap p-[var(--container-padding-normal)] bg-[var(--background)] border border-[var(--brand-midnight)] border-opacity-10 rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-small)" }}
        >
          <Button variant="primary" label="Connect" />
          <Button variant="primary" label="Learn More" />
          <Button variant="primary" label="Get Started" disabled />
        </div>
      </section>

      {/* Inverted variant */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted (on dark background)
        </h2>
        <div
          className="flex items-center flex-wrap p-[var(--container-padding-normal)] bg-[var(--inverted-background)] rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-small)" }}
        >
          <Button variant="inverted" label="Connect" />
          <Button variant="inverted" label="Learn More" />
          <Button variant="inverted" label="Disabled" disabled />
        </div>
      </section>

      {/* Props table */}
      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Props
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 140px 140px 1fr" }}>
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          {[
            ["variant",  `"primary" | "inverted"`, `"primary"`, "Visual style — light or dark section context."],
            ["label",    "string",                  "—",         "Button text. Falls back to children."],
            ["disabled", "boolean",                 "false",     "Muted state, non-interactive."],
            ["onClick",  "() => void",              "—",         "Click handler."],
          ].map(([prop, type, def, desc]) => (
            <div key={prop} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 140px 140px 1fr" }}>
              <code className="font-mono font-bold">{prop}</code>
              <code className="font-mono opacity-60">{type}</code>
              <code className="font-mono opacity-40">{def}</code>
              <span className="opacity-70">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Figma / Code connect callout */}
      <section className="mt-[var(--container-padding-large)]">
        <div
          className="bg-[var(--inverted-background)] text-[var(--inverted-text)] p-[var(--container-padding-normal)]"
          style={{ borderRadius: "var(--container-radius)" }}
        >
          <p className="font-bold text-[18px] leading-[1.3] tracking-[-0.02em] mb-[var(--container-padding-extra-tiny)]">
            Figma Code Connect
          </p>
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">
{`// Figma: Components → Button
// Variant: Style=Primary|Inverted × State=Default|Hover|Focus|Disabled

<Button variant="primary" label="Connect" />`}
          </code>
        </div>
      </section>
    </div>
  );
}
