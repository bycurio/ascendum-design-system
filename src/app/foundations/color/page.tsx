import Link from "next/link";

const brandColors = [
  { name: "Midnight",         token: "--brand-midnight",         hex: "#212121", usage: "Primary text, dark backgrounds, outlines" },
  { name: "Milkyway",         token: "--brand-milkyway",         hex: "#f5f5f5", usage: "Light backgrounds, inverted text" },
  { name: "White",            token: "--brand-white",            hex: "#ffffff", usage: "Surface fills, inverted quote lines" },
  { name: "Black",            token: "--brand-black",            hex: "#000000", usage: "Absolute black (use sparingly)" },
  { name: "Mid Grey",         token: "--brand-mid-grey",         hex: "#8b8b8b", usage: "Quote line rule, muted text" },
  { name: "Dept / Digital",   token: "--brand-dept-digital",     hex: "#bbb5b1", usage: "Digital department accent" },
  { name: "Dept / Talent",    token: "--brand-dept-talent",      hex: "#89cff0", usage: "Talent department accent" },
  { name: "Dept / Mortgages", token: "--brand-dept-mortgages",   hex: "#ca86ff", usage: "Mortgages department accent" },
  { name: "Dept / Products",  token: "--brand-dept-products",    hex: "#de4b54", usage: "Products department accent" },
];

const semanticTokens = [
  { name: "Background",          token: "--background",              light: "#f5f5f5", dark: "#212121" },
  { name: "Text",                token: "--text",                    light: "#212121", dark: "#f5f5f5" },
  { name: "Link",                token: "--link",                    light: "#212121", dark: "#f5f5f5" },
  { name: "Icon",                token: "--icon",                    light: "#212121", dark: "#f5f5f5" },
  { name: "Quote Line",          token: "--quote-line",              light: "#8b8b8b", dark: "#8b8b8b" },
  { name: "Container Fill",      token: "--container-fill",          light: "#ffffff", dark: "#2a2a2a" },
  { name: "Button Stroke",       token: "--button-stroke",           light: "#212121", dark: "#f5f5f5" },
  { name: "Inverted Background", token: "--inverted-background",     light: "#212121", dark: "#f5f5f5" },
  { name: "Inverted Text",       token: "--inverted-text",           light: "#f5f5f5", dark: "#212121" },
  { name: "Inverted Quote Line", token: "--inverted-quote-line",     light: "#ffffff", dark: "#ffffff" },
];

function Swatch({ hex, size = "lg" }: { hex: string; size?: "sm" | "lg" }) {
  return (
    <div
      className={size === "lg" ? "h-12 w-full rounded-[4px] border border-black/10" : "h-8 w-8 rounded-[4px] border border-black/10 shrink-0"}
      style={{ backgroundColor: hex }}
    />
  );
}

export default function ColorPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Color
      </h1>

      {/* Brand primitives */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Brand Primitives
        </h2>
        <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-normal)]">
          Raw values. Never reference these directly in components — always alias through semantic tokens.
        </p>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "var(--container-padding-small)" }}>
          {brandColors.map((color) => (
            <div key={color.token} className="flex flex-col" style={{ gap: "var(--container-padding-extra-tiny)" }}>
              <Swatch hex={color.hex} />
              <p className="font-bold text-[14px] leading-[1.3] tracking-[-0.02em]">{color.name}</p>
              <code className="font-mono text-[12px] opacity-50">{color.hex}</code>
              <code className="font-mono text-[11px] opacity-40">var({color.token})</code>
              <p className="text-[13px] leading-[1.3] opacity-60">{color.usage}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Semantic tokens */}
      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Semantic Tokens
        </h2>
        <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-normal)]">
          Mode-aware tokens. Use these in all components. Switch between light and dark via{" "}
          <code className="font-mono text-[16px]">prefers-color-scheme</code>.
        </p>
        <div className="flex flex-col" style={{ gap: "var(--container-padding-tiny)" }}>
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b border-[var(--text)] border-opacity-20"
            style={{ gridTemplateColumns: "1fr 2fr 1fr 1fr" }}>
            <span>Token</span><span>CSS Variable</span><span>Light</span><span>Dark</span>
          </div>
          {semanticTokens.map((t) => (
            <div key={t.token} className="grid items-center text-[14px] py-2 border-b border-[var(--text)] border-opacity-10"
              style={{ gridTemplateColumns: "1fr 2fr 1fr 1fr" }}>
              <span className="font-bold leading-[1.3]">{t.name}</span>
              <code className="font-mono opacity-50">var({t.token})</code>
              <div className="flex items-center gap-2">
                <Swatch hex={t.light} size="sm" />
                <span className="font-mono text-[12px] opacity-60">{t.light}</span>
              </div>
              <div className="flex items-center gap-2">
                <Swatch hex={t.dark} size="sm" />
                <span className="font-mono text-[12px] opacity-60">{t.dark}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gradients */}
      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Gradients
        </h2>
        <div className="flex flex-col" style={{ gap: "var(--container-padding-small)" }}>
          {[
            { name: "Team",      var: "var(--brand-gradient-team)" },
            { name: "Digital",   var: "var(--brand-gradient-digital)" },
            { name: "Talent",    var: "var(--brand-gradient-talent)" },
            { name: "Mortgages", var: "var(--brand-gradient-mortgages)" },
            { name: "Products",  var: "var(--brand-gradient-products)" },
          ].map((g) => (
            <div key={g.name} className="flex items-center gap-4">
              <div className="h-12 w-48 shrink-0 rounded-[4px]" style={{ backgroundImage: g.var }} />
              <div>
                <p className="font-bold text-[14px]">{g.name}</p>
                <code className="font-mono text-[12px] opacity-50">{g.var}</code>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
