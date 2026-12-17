import { ratingFor, type Score, type Rating, type Level, type Channel } from "@/content/schema";

export const SCORE_COLOR: Record<Rating, string> = {
  works: "var(--color-score-good)",
  ok: "var(--color-score-ok)",
  friction: "var(--color-score-bad)",
};

export const RATING_LABEL: Record<Rating, string> = { works: "Works", ok: "OK", friction: "Friction" };

export const scoreColor = (s: Score) => SCORE_COLOR[ratingFor(s)];
export const scoreLabel = (s: Score) => `${RATING_LABEL[ratingFor(s)]} · ${s}/5`;
export const pad = (n: number) => String(n).padStart(2, "0");
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const levelLabel = (l: Level) => cap(l);
export const channelLabel = (c: Channel) => (c === "app" ? "App" : c === "web" ? "Web" : "Mobile web");

export function dateLabel(iso: string | null): string {
  if (!iso) return "[date]";
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Sydney" });
}

export const capturedLabel = (iso: string | null) => `Captured ${dateLabel(iso)}`;

export function statusLabel(s: "published" | "placeholder" | "coming-soon") {
  return s === "coming-soon" ? "Coming soon" : cap(s);
}
