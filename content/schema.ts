// Content model for a Teardown. One file per teardown in content/teardowns/<slug>.json.

export type Score = 1 | 2 | 3 | 4 | 5;
export type Rating = "works" | "ok" | "friction"; // derived: 4–5 works, 3 ok, 1–2 friction
export type TasteVerdict = "considered" | "generic" | "careless";
export type Channel = "app" | "web";
export type Access = "free" | "subscriber";
export type Level = "low" | "medium" | "high";

export interface Screen {
  channel: Channel;
  src: string | null; // path under /public/screens/<slug>/, null until captured
  alt: string;
}

export interface Stage {
  num: number; // 1–7
  name: string; // two or three words: "Upload evidence"
  score: Score;
  happens: string; // what the customer does
  friction: string; // what goes wrong ("Nothing worth flagging." if none)
  fix: string; // concrete improvement, always present
  screens: Screen[]; // one per channel captured
}

export interface Fix {
  title: string;
  detail: string;
  stage: number;
  impact: Level;
  effort: Level;
  doneBetterBy: string | null; // brand that already does it well
}

export interface TasteCritique {
  verdict: TasteVerdict;
  moment: string;
  gotRight: string;
  gaveItAway: string;
  fixInOneLine: string;
}

export interface Teardown {
  slug: string;
  status: "published" | "placeholder" | "coming-soon";
  industry: string; // "Insurance"
  product: string; // "Home & contents"
  job: string; // the article title, in customer words: "Submit a claim"
  dek: string; // one-line summary for cards
  brands: string[]; // ["[Brand A]"] until real
  capturedOn: string | null; // ISO date
  channels: Channel[];
  intro: string; // 2–3 sentences
  topFixes: [Fix, Fix, Fix]; // free
  stages: Stage[]; // max 7 — subscriber
  opportunities: Fix[]; // ranked — subscriber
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
  previewScores: Score[]; // 7 dots on the card; illustrative only
  verdict: TasteVerdict | null; // null shows "TBC"
}

export const ratingFor = (s: Score): Rating => (s >= 4 ? "works" : s === 3 ? "ok" : "friction");
