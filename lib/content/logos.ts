export type LogoGlyph =
  | "arc"
  | "bars"
  | "diamond"
  | "grid"
  | "loop"
  | "peak"
  | "shield"
  | "stack"
  | "triangle"
  | "wave";

export type TrustLogo = {
  id: string;
  name: string;
  glyph: LogoGlyph;
};

/** Fictional partner marks — swap with real logos via this config only */
export const trustLogos: TrustLogo[] = [
  { id: "meridian", name: "Meridian Insurance Group", glyph: "shield" },
  { id: "northline", name: "Northline Financial", glyph: "bars" },
  { id: "crestview", name: "Crestview Home Services", glyph: "peak" },
  { id: "apex", name: "Apex Learning Co.", glyph: "triangle" },
  { id: "harbor", name: "Harbor Health Partners", glyph: "arc" },
  { id: "summit", name: "Summit Mutual", glyph: "diamond" },
  { id: "bridgeport", name: "Bridgeport Capital", glyph: "grid" },
  { id: "evergreen", name: "Evergreen Property Group", glyph: "wave" },
  { id: "atlas", name: "Atlas Education Network", glyph: "stack" },
  { id: "sterling", name: "Sterling Coverage Inc.", glyph: "loop" },
  { id: "pioneer", name: "Pioneer Lending", glyph: "bars" },
  { id: "vantage", name: "Vantage Wellness", glyph: "shield" },
];

export const logoMarqueeContent = {
  eyebrow: "Trusted Across the Industry",
  description:
    "Seagulls Media Solutions supports performance programs for leading organizations across insurance, finance, home services, education, and health.",
} as const;
