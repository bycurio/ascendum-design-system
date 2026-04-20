import Link from "next/link";

const typeStyles = [
  { name: "Desktop / H1", size: 56, weight: 700, lh: "100%",  ls: "-2%", cls: "text-[56px] font-bold leading-none tracking-[-0.02em]" },
  { name: "Desktop / H2", size: 40, weight: 700, lh: "100%",  ls: "-2%", cls: "text-[40px] font-bold leading-none tracking-[-0.02em]" },
  { name: "Desktop / H3", size: 20, weight: 700, lh: "130%",  ls: "-1%", cls: "text-[20px] font-bold leading-[1.3] tracking-[-0.01em]" },
  { name: "Mobile / H1",  size: 42, weight: 700, lh: "100%",  ls: "-2%", cls: "text-[42px] font-bold leading-none tracking-[-0.02em]" },
  { name: "Mobile / H2",  size: 32, weight: 700, lh: "100%",  ls: "-2%", cls: "text-[32px] font-bold leading-none tracking-[-0.02em]" },
  { name: "Mobile / H3",  size: 20, weight: 700, lh: "130%",  ls: "-1%", cls: "text-[20px] font-bold leading-[1.3] tracking-[-0.01em]" },
  { name: "Body / Normal",size: 18, weight: 400, lh: "130%",  ls: "-2%", cls: "text-[18px] font-normal leading-[1.3] tracking-[-0.02em]" },
  { name: "Body / Bold",  size: 18, weight: 700, lh: "130%",  ls: "-2%", cls: "text-[18px] font-bold leading-[1.3] tracking-[-0.02em]" },
  { name: "Body / Link",  size: 18, weight: 400, lh: "130%",  ls: "-2%", cls: "text-[18px] font-normal leading-[1.3] tracking-[-0.02em] underline" },
  { name: "Footnote",     size: 14, weight: 400, lh: "130%",  ls: "-2%", cls: "text-[14px] font-normal leading-[1.3] tracking-[-0.02em]" },
  { name: "Footnote Link",size: 14, weight: 700, lh: "130%",  ls: "-2%", cls: "text-[14px] font-bold leading-[1.3] tracking-[-0.02em] underline" },
  { name: "Form / Content",size:16, weight: 400, lh: "20px",  ls: "-2%", cls: "text-[16px] font-normal leading-[20px] tracking-[-0.02em]" },
];

export default function TypographyPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        Typography
      </h1>

      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        All type is set in <strong>Barlow</strong>, used at two weights: Regular (400) and Bold (700).
        Letter spacing is consistently negative for a tight, editorial feel.
      </p>

      <div className="flex flex-col" style={{ gap: 0 }}>
        <div className="grid text-[14px] font-bold tracking-[-0.02em] opacity-50 pb-3 border-b-2 border-[var(--text)]"
          style={{ gridTemplateColumns: "200px 1fr 60px 60px 80px 80px" }}>
          <span>Style</span><span>Sample</span><span>Size</span><span>Weight</span><span>Line Height</span><span>Letter Spacing</span>
        </div>
        {typeStyles.map((s) => (
          <div key={s.name} className="grid items-center py-6 border-b border-[var(--text)] border-opacity-10"
            style={{ gridTemplateColumns: "200px 1fr 60px 60px 80px 80px" }}>
            <span className="text-[14px] font-bold tracking-[-0.02em] opacity-60">{s.name}</span>
            <span className={s.cls}>Develop Beyond</span>
            <span className="text-[14px] opacity-50">{s.size}px</span>
            <span className="text-[14px] opacity-50">{s.weight}</span>
            <span className="text-[14px] opacity-50">{s.lh}</span>
            <span className="text-[14px] opacity-50">{s.ls}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
