import type { Score } from "@/content/schema";
import { scoreColor, scoreLabel } from "@/lib/format";

export function ScorePill({ score }: { score: Score }) {
  // Ink text on every score colour keeps 4.5:1 contrast (white on the red would not).
  const light = score >= 4;
  return (
    <span
      className="label whitespace-nowrap border-2 border-ink px-2.5 py-1.5 text-[12px] tracking-[0.08em]"
      style={{ background: scoreColor(score), color: light ? "#ffffff" : "var(--color-ink)" }}
    >
      {scoreLabel(score)}
    </span>
  );
}
