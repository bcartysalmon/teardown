import type { Score } from "@/content/schema";
import { scoreColor } from "@/lib/format";

/** Static strip of score segments (cards). The interactive one lives in ScreenPanel. */
export function ScoreStrip({ scores, label }: { scores: Score[]; label?: string }) {
  return (
    <div className="flex gap-1.5">
      {label && <span className="sr-only">{label}</span>}
      {scores.map((s, i) => (
        <span key={i} aria-hidden="true" className="h-3 flex-1 border-2 border-ink" style={{ background: scoreColor(s) }} />
      ))}
    </div>
  );
}
