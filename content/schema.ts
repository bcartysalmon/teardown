// Content model for a Teardown. One file per teardown in content/teardowns/<slug>.json.
// A teardown follows one job across several brands. Every brand is scored on the same stages.

export type Score = 1 | 2 | 3 | 4 | 5;
export type Rating = "works" | "ok" | "friction"; // derived: 4–5 works, 3 ok, 1–2 friction
export type TasteVerdict = "considered" | "generic" | "careless";
export type Channel = "app" | "web" | "mobile-web"; // mobile-web renders in the phone frame
export type Access = "free" | "subscriber";
export type Level = "low" | "medium" | "high";

export interface Screen {
  channel: Channel;
  src: string | null; // path under /public/screens/<slug>/, null until captured
  alt: string;
}

export interface Stage {
  num: number; // 1–7, same stages for every brand
  name: string; // two or three words: "Your car"
  score: Score;
  happens: string; // what the customer does
  friction: string; // what goes wrong ("Nothing worth flagging." if none)
  fix: string; // concrete improvement, always present
  screens: Screen[]; // one per channel captured
}

export interface Figure {
  label: string; // "Time to price"
  value: string; // "3 min 14 sec"
  flag: boolean; // true = shown in red as a problem
}

export interface BrandRun {
  name: string; // "RACV"
  domain: string; // "racv.com.au", shown in the browser frame
  figures: Figure[]; // headline numbers, same labels for every brand
  stages: Stage[];
}

export interface Fix {
  title: string;
  detail: string;
  stage: number;
  brand: string | null; // which brand needs it, null if all
  impact: Level;
  effort: Level;
  doneBetterBy: string | null; // brand that already does it well
}

export interface TasteCritique {
  brand: string;
  verdict: TasteVerdict;
  moment: string;
  gotRight: string;
  gaveItAway: string;
  fixInOneLine: string;
}

export interface ComparisonItem {
  brand: string;
  src: string;
  alt: string;
  caption: string;
}

export interface Comparison {
  title: string; // "Same question, three answers"
  intro: string;
  items: ComparisonItem[];
}

export interface IdealStage {
  num: number; // matches the stage number
  state: string; // what good looks like, in the customer's words
  closest: string | null; // brand nearest to it today, null if nobody
  tip: string; // one small change a team could try this sprint
}

export interface Ideal {
  headline: string; // the ideal journey in one line
  stages: IdealStage[]; // one per stage
}

export interface Teardown {
  slug: string;
  status: "published" | "placeholder" | "coming-soon";
  industry: string; // "Insurance"
  product: string; // "Car"
  job: string; // the article title, in customer words: "Get a car insurance quote"
  dek: string; // one-line summary for cards
  capturedOn: string | null; // ISO date
  channels: Channel[];
  intro: string; // 2–3 sentences
  verdict: { headline: string; body: string };
  brands: BrandRun[];
  topFixes: [Fix, Fix, Fix]; // free
  comparisons: Comparison[];
  opportunities: Fix[]; // ranked
  ideal: Ideal; // what good looks like
  taste: TasteCritique; // free
  method: string; // one line: device, account type, where we stopped
  access: { journey: Access; opportunities: Access };
}

// Lightweight entry for home-page cards that have no full teardown yet (content/placeholders.json).
export interface TeardownCard {
  slug: string;
  status: "placeholder" | "coming-soon";
  industry: string;
  job: string;
  dek: string;
}

export const ratingFor = (s: Score): Rating => (s >= 4 ? "works" : s === 3 ? "ok" : "friction");
