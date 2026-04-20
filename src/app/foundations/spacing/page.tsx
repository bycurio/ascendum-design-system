import Link from "next/link";

const spacingTokens = [
  { name: "Extra Tiny", token: "--container-padding-extra-tiny", desktop: 8,   mobile: 8  },
  { name: "Tiny",       token: "--container-padding-tiny",       desktop: 16,  mobile: 12 },
  { name: "Small",      token: "--container-padding-small",      desktop: 32,  mobile: 24 },
  { name: "Normal",     token: "--container-padding-normal",     desktop: 48,  mobile: 32 },
  { name: "Large",      token: "--container-padding-large",      desktop: 96,  mobile: 48 },
  { name: "Huge",       token: "--container-padding-huge",       desktop: 288, mobile: 96 },
];

const containerTokens = [
  { name: "Container Width",    token: "--container-width",      desktop: 1174, mobile: 264 },
  { name: "Container Radius",   token: "--container-radius",     desktop: 20,   mobile: 20 },
  { name: "Button Radius",      token: "--button-radius",        desktop: 0,    mobile: 0 },
  { name: "Field Radius",       token: "--field-radius",         desktop: 4,    mobile: 4 },
  { name: "Full Width",         token: "--full-width-width",     desktop: 1366, mobile: 360 },
  { name: "Columns Gap",        token: "--columns-gap",          desktop: 32,   mobile: 32 },
  { name: "Body Icon",          token: "--body-icon",            desktop: 64,   mobile: 48 },
];

export default function SpacingPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Spacing
      </h1>

      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        All spacing and sizing values are responsive — desktop values at ≥768px, mobile below.
        Use CSS variables directly; never hardcode pixel values.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Padding Scale
        </h2>
        <div className="flex flex-col" style={{ gap: "var(--container-padding-tiny)" }}>
          {spacingTokens.map((t) => (
            <div key={t.token} className="flex items-center" style={{ gap: "var(--container-padding-small)" }}>
              <div
                className="bg-[var(--brand-dept-products)] opacity-50 shrink-0"
                style={{ width: Math.min(t.desktop, 288), height: 24 }}
              />
              <div>
                <p className="font-bold text-[14px] leading-[1.3]">{t.name}</p>
                <code className="font-mono text-[12px] opacity-50">var({t.token})</code>
                <span className="text-[12px] opacity-50 ml-3">Desktop: {t.desktop}px · Mobile: {t.mobile}px</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Container & Sizing Tokens
        </h2>
        <div className="flex flex-col" style={{ gap: "var(--container-padding-extra-tiny)" }}>
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b border-[var(--text)] border-opacity-20"
            style={{ gridTemplateColumns: "200px 2fr 100px 100px" }}>
            <span>Name</span><span>Token</span><span>Desktop</span><span>Mobile</span>
          </div>
          {containerTokens.map((t) => (
            <div key={t.token} className="grid items-center py-2 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "200px 2fr 100px 100px" }}>
              <span className="font-bold">{t.name}</span>
              <code className="font-mono opacity-50">var({t.token})</code>
              <span className="opacity-70">{t.desktop}px</span>
              <span className="opacity-70">{t.mobile}px</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
