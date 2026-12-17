import type { Score } from "@/content/schema";
import { pad, scoreColor, RATING_LABEL } from "@/lib/format";
import { ratingFor } from "@/content/schema";

export interface Series {
  name: string;
  scores: Score[];
}

interface Props {
  series: Series[];
  /** "lg" adds stage names under the line and a key. */
  size?: "sm" | "lg";
  /** Stage names, shared by every series. */
  names: string[];
  title?: string;
}

// Line styles tell brands apart without colour (colour is reserved for scores).
const DASH = ["", "12 8", "3 7", "18 6 3 6"];

const W = 700;
const H = 200;
const LABEL_W = 130;

export function JourneyLine({ series, size = "sm", names, title = "Journey line" }: Props) {
  const n = names.length;
  const multi = series.length > 1;
  const plotW = multi ? W - LABEL_W : W;
  const col = plotW / Math.max(n, 1);
  // Nudge overlapping brands apart vertically so every line stays visible.
  const offset = (bi: number) => (multi ? (bi - (series.length - 1) / 2) * 7 : 0);

  const desc = series
    .map(
      (sr) =>
        (multi ? `${sr.name}: ` : "") +
        sr.scores.map((s, i) => `${pad(i + 1)} ${names[i]} ${RATING_LABEL[ratingFor(s)]} ${s} out of 5`).join(", "),
    )
    .join(". ");

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${title}. ${desc}.`} className="block overflow-visible">
        <line x1="0" y1="100" x2={plotW} y2="100" stroke="var(--color-rule-soft)" strokeWidth="2" strokeDasharray="5 8" />
        {series.map((sr, bi) => {
          const pts = sr.scores.map((s, i) => ({ x: Math.round(col / 2 + i * col), y: 20 + (5 - s) * 40 + offset(bi), s }));
          const d = pts.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");
          const last = pts[pts.length - 1];
          return (
            <g key={sr.name}>
              <path d={d} fill="none" stroke="var(--color-ink)" strokeWidth={multi ? 4 : size === "lg" ? 5 : 6} strokeDasharray={multi ? DASH[bi % DASH.length] : undefined} />
              {pts.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={multi ? 11 : p.s <= 2 ? 18 : 16} fill={scoreColor(p.s)} stroke="var(--color-ink)" strokeWidth="3" />
              ))}
              {multi && last && (
                <text x={last.x + 20} y={last.y + 5} fontFamily="var(--font-mono)" fontSize="15" fill="var(--color-ink)">
                  {sr.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {size === "lg" && (
        <div aria-hidden="true" className="mt-3 grid text-center font-mono text-[12px] text-muted" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, width: `${(plotW / W) * 100}%` }}>
          {names.map((nm, i) => (
            <span key={i}>{nm}</span>
          ))}
        </div>
      )}
      {multi && size === "lg" && (
        <div aria-hidden="true" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px]">
          {series.map((sr, bi) => (
            <span key={sr.name} className="flex items-center gap-2 whitespace-nowrap">
              <svg width="30" height="8">
                <line x1="0" y1="4" x2="30" y2="4" stroke="currentColor" strokeWidth="4" strokeDasharray={DASH[bi % DASH.length]} />
              </svg>
              {sr.name}
            </span>
          ))}
        </div>
      )}
    </figure>
  );
}
