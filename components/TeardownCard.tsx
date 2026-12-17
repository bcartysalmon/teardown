import Link from "next/link";
import type { CardView } from "@/lib/content";
import { ScoreStrip } from "./ScoreStrip";
import { dateLabel, statusLabel } from "@/lib/format";

export function TeardownCard({ card }: { card: CardView }) {
  const live = card.href !== null;
  const body = (
    <>
      <div className="label flex justify-between gap-3 text-[12px] text-muted">
        <span>{card.industry}</span>
        <span>{statusLabel(card.status)}</span>
      </div>
      <h3 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.02em]">{card.job}</h3>
      <p className="m-0 text-[16px] leading-normal">{card.dek}</p>
      {card.rows.length > 0 && (
        <div className="flex flex-col gap-2">
          {card.rows.map((r) => (
            <div key={r.brand} className="grid grid-cols-[7.5rem_1fr] items-center gap-3">
              <span className="truncate font-mono text-[12px] text-muted">{r.brand}</span>
              <ScoreStrip scores={r.scores} label={`${r.brand} stage scores: ${r.scores.join(", ")} out of 5.`} />
            </div>
          ))}
        </div>
      )}
      {live && (
        <div className="label mt-auto flex items-center justify-between gap-3 text-[12px] tracking-[0.08em]">
          <span className="normal-case tracking-normal text-muted">{dateLabel(card.capturedOn)}</span>
          <span aria-hidden="true">Read →</span>
        </div>
      )}
    </>
  );

  const cls = `flex flex-col gap-[18px] border-[3px] border-ink p-7 no-underline ${live ? "bg-surface" : "border-dashed bg-transparent"}`;
  return live ? (
    <Link href={card.href!} className={`${cls} hover:bg-paper`}>
      {body}
    </Link>
  ) : (
    <article className={cls} aria-label={`${card.job}, ${statusLabel(card.status).toLowerCase()}`}>
      {body}
    </article>
  );
}

export function TeardownGrid({ cards }: { cards: CardView[] }) {
  return (
    <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))]">
      {cards.map((c) => (
        <TeardownCard key={c.slug} card={c} />
      ))}
    </div>
  );
}
