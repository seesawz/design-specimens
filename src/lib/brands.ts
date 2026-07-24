export const TARGETS = [
  "claude",
  "kimi",
  "vercel",
  "apple",
  "google",
  "microsoft",
  "ibm",
  "github",
  "stripe",
  "linear",
  "spotify",
  "compare",
] as const;
export type Target = (typeof TARGETS)[number];

export interface BrandMeta {
  id: Exclude<Target, "compare">;
  name: string;
  color: string;
  num: string;
  /** Optional CSS border for the sidebar dot (e.g. light dot on light bg). */
  dotBorder?: string;
}

export const BRANDS: BrandMeta[] = [
  { id: "claude", name: "Claude", color: "#D97757", num: "01" },
  { id: "kimi", name: "Kimi", color: "#1F1F1F", num: "02", dotBorder: "1px solid #E2E0D9" },
  { id: "vercel", name: "Vercel", color: "#000000", num: "03" },
  { id: "apple", name: "Apple", color: "#0071E3", num: "04" },
  { id: "google", name: "Google", color: "#6750A4", num: "05" },
  { id: "microsoft", name: "Microsoft", color: "#0F6CBD", num: "06" },
  { id: "ibm", name: "IBM", color: "#0F62FE", num: "07" },
  { id: "github", name: "GitHub", color: "#1F883D", num: "08" },
  { id: "stripe", name: "Stripe", color: "#635BFF", num: "09" },
  { id: "linear", name: "Linear", color: "#5E6AD2", num: "10" },
  { id: "spotify", name: "Spotify", color: "#1ED760", num: "11" },
];
