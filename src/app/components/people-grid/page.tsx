import Link from "next/link";
import { PeopleGrid } from "@/components/content-blocks/PeopleGrid";

const people = [
  { name: "Sarah Johnson",  title: "Managing Director",     department: "digital"   as const },
  { name: "Michael Chen",   title: "Head of Technology",    department: "products"  as const },
  { name: "Emma Williams",  title: "Talent Lead",           department: "talent"    as const },
  { name: "James O'Brien",  title: "Mortgages Director",    department: "mortgages" as const },
  { name: "Priya Sharma",   title: "Senior Engineer",       department: "digital"   as const },
  { name: "Tom Reid",       title: "Design Lead",           department: "products"  as const },
];

export default function PeopleGridPage() {
  return (
    <div style={{ padding: "var(--container-padding-large)" }}>
      <Link href="/" className="text-[14px] font-bold tracking-[-0.02em] opacity-60 hover:opacity-100 mb-[var(--container-padding-large)] block">
        ← Design System
      </Link>

      <h1 className="font-bold text-[56px] leading-none tracking-[-0.02em] text-[var(--text)] mb-[var(--container-padding-normal)]">
        People Grid
      </h1>
      <p className="font-normal text-[18px] leading-[1.3] tracking-[-0.02em] opacity-70 mb-[var(--container-padding-large)]"
        style={{ maxWidth: "var(--columns-two)" }}>
        Team member card grid. Cards are{" "}
        <code className="font-mono">var(--columns-three)</code> (370px) wide with a square
        photo placeholder, a department accent bar, bold name, and muted title. Department
        colours use the brand accent tokens.
      </p>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Default
        </h2>
        <div className="border border-[var(--text)] border-opacity-10 rounded-[var(--container-radius)] overflow-hidden py-[var(--container-padding-normal)]">
          <PeopleGrid people={people} />
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Inverted
        </h2>
        <div className="overflow-hidden rounded-[var(--container-radius)]">
          <div className="bg-[var(--inverted-background)] py-[var(--container-padding-normal)]">
            <PeopleGrid variant="inverted" people={people.slice(0, 3)} />
          </div>
        </div>
      </section>

      <section className="mb-[var(--container-padding-large)]">
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          Department accent colours
        </h2>
        <div
          className="flex flex-wrap items-center"
          style={{ gap: "var(--container-padding-normal)" }}
        >
          {[
            { dept: "digital",   color: "var(--brand-dept-digital)",   hex: "#bbb5b1" },
            { dept: "talent",    color: "var(--brand-dept-talent)",    hex: "#89cff0" },
            { dept: "mortgages", color: "var(--brand-dept-mortgages)", hex: "#ca86ff" },
            { dept: "products",  color: "var(--brand-dept-products)",  hex: "#de4b54" },
          ].map(({ dept, color, hex }) => (
            <div key={dept} className="flex items-center" style={{ gap: "var(--container-padding-extra-tiny)" }}>
              <div className="w-8 h-1 rounded-full" style={{ backgroundColor: color }} />
              <span className="font-bold text-[14px] tracking-[-0.02em] capitalize">{dept}</span>
              <code className="font-mono text-[12px] opacity-40">{hex}</code>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-bold text-[20px] leading-[1.3] tracking-[-0.01em] mb-[var(--container-padding-small)]">
          PersonCard shape
        </h2>
        <div className="flex flex-col">
          <div className="grid font-bold text-[14px] tracking-[-0.02em] opacity-50 pb-2 border-b-2 border-[var(--text)]"
            style={{ gridTemplateColumns: "160px 260px 120px 1fr" }}>
            <span>Field</span><span>Type</span><span>Required</span><span>Description</span>
          </div>
          {[
            ["name",       "string",                                      "yes",  "Full name displayed in bold."],
            ["title",      "string",                                      "no",   "Role shown at 70% opacity."],
            ["department", `"digital" | "talent" | "mortgages" | "products"`, "no", "Controls the accent bar colour."],
            ["photo",      "ReactNode",                                   "no",   "Replaces the placeholder square."],
          ].map(([field, type, req, desc]) => (
            <div key={field} className="grid items-start py-3 border-b border-[var(--text)] border-opacity-10 text-[14px]"
              style={{ gridTemplateColumns: "160px 260px 120px 1fr" }}>
              <code className="font-mono font-bold">{field}</code>
              <code className="font-mono opacity-60">{type}</code>
              <span className="opacity-40">{req}</span>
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
          <code className="font-mono text-[14px] opacity-70 block whitespace-pre">{`// Figma: Components → People Grid
// Variant: Theme=Default|Inverted

<PeopleGrid people={[
  { name: "Sarah Johnson", title: "Managing Director", department: "digital" },
  { name: "Michael Chen",  title: "Head of Technology", department: "products" },
]} />`}</code>
        </div>
      </section>
    </div>
  );
}
