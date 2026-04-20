import Link from "next/link";
import { Field } from "@/components/ui/Field";

export default function FieldPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Field
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Text, email, and textarea inputs. 4px radius, Barlow 16px. Label above, optional error
        message below. Stroke tokens: <code className="font-mono">var(--form-border)</code> default,{" "}
        <code className="font-mono">var(--brand-dept-products)</code> on error.
      </p>

      {/* Text states */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Text — States
        </h2>
        <div
          className="flex flex-wrap p-[var(--container-padding-normal)] bg-[var(--background)] border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-small)" }}
        >
          <Field type="text" label="Label" placeholder="Placeholder text" />
          <Field type="text" label="Label" placeholder="Placeholder text" error="This field is required." />
          <Field type="text" label="Label" placeholder="Disabled" disabled />
        </div>
      </section>

      {/* Email */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Email
        </h2>
        <div
          className="flex flex-wrap p-[var(--container-padding-normal)] bg-[var(--background)] border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-small)" }}
        >
          <Field type="email" label="Email address" placeholder="you@example.com" />
          <Field type="email" label="Email address" placeholder="you@example.com" error="Enter a valid email." />
        </div>
      </section>

      {/* Textarea */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Textarea
        </h2>
        <div
          className="flex flex-wrap p-[var(--container-padding-normal)] bg-[var(--background)] border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)]"
          style={{ gap: "var(--container-padding-small)" }}
        >
          <Field type="textarea" label="Message" placeholder="Tell us about your project…" />
          <Field type="textarea" label="Message" placeholder="Disabled" disabled />
        </div>
      </section>

      {/* Props */}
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
            ["type",        `"text" | "email" | "textarea"`, `"text"`,    "Input type. Renders textarea element for 'textarea'."],
            ["label",       "string",                         "—",         "Visible label above the field."],
            ["placeholder", "string",                         "—",         "Placeholder text inside the field."],
            ["error",       "string",                         "—",         "Error message shown below. Also sets red border."],
            ["disabled",    "boolean",                        "false",     "Disables interaction and mutes opacity."],
            ["value",       "string",                         "—",         "Controlled value."],
            ["onChange",    "(e) => void",                    "—",         "Change handler."],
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → Field
// Variant: Type=Text|Email|Textarea × State=Default|Focus|Error|Disabled

<Field type="text" label="Label" placeholder="Placeholder text" />
<Field type="email" label="Email address" error="Enter a valid email." />`}</code>
        </div>
      </section>
    </div>
  );
}
