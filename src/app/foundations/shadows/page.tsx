import Link from "next/link";

export default function ShadowsPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Shadows
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Ascendum's design language is flat by intent — elevation is expressed through
        colour contrast and spacing, not drop shadows. No shadow tokens are defined.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Elevation Approach
        </h2>
        <div
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "var(--container-padding-small)" }}
        >
          {[
            { label: "Inverted background",  desc: "Dark sections sit visually above light ones — no shadow needed." },
            { label: "Container fill",       desc: "var(--container-fill) lifts cards off the page background." },
            { label: "Border / stroke",      desc: "1–2px outlines on interactive elements (Button, Field) create separation." },
            { label: "Border radius",        desc: "var(--container-radius) = 20px on cards; var(--button-radius) = 0px on buttons." },
          ].map(({ label, desc }) => (
            <div
              key={label}
              className="flex flex-col p-[var(--container-padding-small)] border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)]"
              style={{ gap: "var(--container-padding-extra-tiny)" }}
            >
              <span className="font-bold text-[14px] tracking-[-0.02em]">{label}</span>
              <span className="font-normal text-[14px] tracking-[-0.02em] opacity-60">{desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
