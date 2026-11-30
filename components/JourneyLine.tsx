import type { Score } from "@/content/schema";
import { pad, scoreColor, RATING_LABEL } from "@/lib/format";
import { ratingFor } from "@/content/schema";

interface Props {
  scores: Score[];
  /** "lg" adds stage numbers under the line. */
  size?: "sm" | "lg";
  /** Stage names, used for the accessible description. */
  names?: string[];
  title?: string;
}

const W = 700;
const H = 200;

export function JourneyLine({ scores, size = "sm", names, title = "Journey line" }: Props) {
  const n = scores.length;
  const col = W / Math.max(n, 1);
  const pts = scores.map((s, i) => ({
    x: Math.round(col / 2 + i * col),
    y: 20 + (5 - s) * 40,
    r: s <= 2 ? 18 : 16,
    fill: scoreColor(s),
    s,
  }));
  const d = pts.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");
  const desc = scores
    .map((s, i) => `${pad(i + 1)}${names?.[i] ? ` ${names[i]}` : ""}: ${RATING_LABEL[ratingFor(s)]}, ${s} out of 5`)
    .join("; ");

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${title}. ${desc}.`} className="block overflow-visible">
        <line x1="0" y1="100" x2={W} y2="100" stroke="var(--color-rule-soft)" strokeWidth="2" strokeDasharray="5 8" />
        <path d={d} fill="none" stroke="var(--color-ink)" strokeWidth={size === "lg" ? 5 : 6} strokeLinejoin="miter" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.fill} stroke="var(--color-ink)" strokeWidth="3" />
        ))}
      </svg>
      {size === "lg" && (
        <div
          aria-hidden="true"
          className="mt-3 grid text-center font-mono text-[12px] text-muted"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {scores.map((_, i) => (
            <span key={i}>{pad(i + 1)}</span>
          ))}
        </div>
      )}
    </figure>
  );
}
