/**
 * Ascendum Design System — Token constants
 *
 * CSS custom properties are the runtime source of truth.
 * These TypeScript constants are for static analysis, autocomplete,
 * and Code Connect prop mapping only.
 */

// ── Brand primitives ──────────────────────────────────────────
export const brand = {
  midnight:           "#212121",
  milkyway:           "#f5f5f5",
  white:              "#ffffff",
  black:              "#000000",
  midGrey:            "#8b8b8b",
  deptDigital:        "#bbb5b1",
  deptTalent:         "#89cff0",
  deptMortgages:      "#ca86ff",
  deptProducts:       "#de4b54",
} as const;

// ── Gradient definitions ──────────────────────────────────────
export const gradients = {
  team:       "var(--brand-gradient-team)",
  digital:    "var(--brand-gradient-digital)",
  talent:     "var(--brand-gradient-talent)",
  mortgages:  "var(--brand-gradient-mortgages)",
  products:   "var(--brand-gradient-products)",
} as const;

// ── Typography scale ──────────────────────────────────────────
export const typography = {
  "desktop-h1":   { fontSize: 56,  fontWeight: 700, lineHeight: 1,    letterSpacing: "-0.02em" },
  "desktop-h2":   { fontSize: 40,  fontWeight: 700, lineHeight: 1,    letterSpacing: "-0.02em" },
  "desktop-h3":   { fontSize: 20,  fontWeight: 700, lineHeight: 1.3,  letterSpacing: "-0.01em" },
  "mobile-h1":    { fontSize: 42,  fontWeight: 700, lineHeight: 1,    letterSpacing: "-0.02em" },
  "mobile-h2":    { fontSize: 32,  fontWeight: 700, lineHeight: 1,    letterSpacing: "-0.02em" },
  "mobile-h3":    { fontSize: 20,  fontWeight: 700, lineHeight: 1.3,  letterSpacing: "-0.01em" },
  "body-normal":  { fontSize: 18,  fontWeight: 400, lineHeight: 1.3,  letterSpacing: "-0.02em" },
  "body-bold":    { fontSize: 18,  fontWeight: 700, lineHeight: 1.3,  letterSpacing: "-0.02em" },
  "body-link":    { fontSize: 18,  fontWeight: 400, lineHeight: 1.3,  letterSpacing: "-0.02em" },
  "footnote":     { fontSize: 14,  fontWeight: 400, lineHeight: 1.3,  letterSpacing: "-0.02em" },
  "footnote-link":{ fontSize: 14,  fontWeight: 700, lineHeight: 1.3,  letterSpacing: "-0.02em" },
  "form-content": { fontSize: 16,  fontWeight: 400, lineHeight: "20px", letterSpacing: "-0.02em" },
} as const;

// ── Spacing scale (Desktop) ───────────────────────────────────
export const spacing = {
  none:       0,
  extraTiny:  8,
  tiny:       16,
  small:      32,
  normal:     48,
  large:      96,
  huge:       288,
} as const;

// ── Radii ─────────────────────────────────────────────────────
export const radius = {
  none:       0,
  field:      4,
  container:  20,
  button:     0,
} as const;

// ── Shadows ───────────────────────────────────────────────────
export const shadows = {
  container: [
    "0 4px 8px rgba(0,0,0,0.05)",
    "0 8px 16px rgba(0,0,0,0.05)",
    "0 16px 32px rgba(0,0,0,0.05)",
  ].join(", "),
} as const;

// ── Component variant types ───────────────────────────────────
export type ButtonVariant  = "primary" | "inverted";
export type ButtonState    = "default" | "hover" | "focus" | "disabled";
export type ButtonSize     = "default";

export type FieldType      = "text" | "email" | "textarea";

export type ThemeVariant   = "light" | "dark";
