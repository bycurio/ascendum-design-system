import Link from "next/link";
import { Map } from "@/components/content-blocks/Map";

export default function MapPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Map
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Full-width map embed at a 16:6 aspect ratio, padded by{" "}
        <code className="font-mono">var(--container-padding-large)</code> on each side.
        Pass an <code className="font-mono">embedUrl</code> for a live Google Maps / Mapbox
        iframe; omit it for the labelled placeholder.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Placeholder (no embed URL)
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden">
          <Map label="Dublin, Ireland" />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <Map variant="inverted" label="Dublin, Ireland" />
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
            ["embedUrl", "string",               "—",         "Google Maps or Mapbox embed URL loaded in iframe."],
            ["label",    "string",               `"Map"`,     "Accessible title for the iframe; also shown in placeholder."],
            ["variant",  `"default" | "inverted"`, `"default"`, "Outer background."],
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Map
// Variant: Theme=Default|Inverted

<Map
  embedUrl="https://www.google.com/maps/embed?pb=…"
  label="Ascendum Dublin Office"
/>`}</code>
        </div>
      </section>
    </div>
  );
}
