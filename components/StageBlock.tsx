"use client";

import type { Stage } from "@/content/schema";
import { ScorePill } from "./ScorePill";
import { pad } from "@/lib/format";
import { useReader } from "./ReaderContext";

const LABEL = "label mb-1.5 text-[12px] text-muted";

export function StageBlock({ stage, index }: { stage: Stage; index: number }) {
  const { active, showStage } = useReader();
  const on = active === index;
  const headingId = `stage-${stage.num}-h`;

  return (
    <article
      data-stage={index}
      aria-labelledby={headingId}
      aria-current={on ? "step" : undefined}
      className={`flex scroll-mt-6 flex-col gap-4 p-5 transition-colors sm:p-6 ${
        on ? "border-4 border-ink bg-paper" : "border-2 border-rule-soft bg-surface m-0.5"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[14px] text-muted">{pad(stage.num)}</span>
          <h3 id={headingId} className="m-0 font-display text-[26px] font-bold leading-tight">
            {stage.name}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <ScorePill score={stage.score} />
          <button
            type="button"
            onClick={() => showStage(index)}
            aria-label={`View screen for stage ${pad(stage.num)}, ${stage.name}`}
            aria-controls="screens-panel"
            className="btn-line border-2 border-ink px-3 py-2 text-[12px]"
          >
            View screen
          </button>
        </div>
      </div>
      <dl className="m-0 grid gap-x-6 gap-y-4 text-[16px] leading-normal [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
        <div>
          <dt className={LABEL}>What happens</dt>
          <dd className="m-0">{stage.happens}</dd>
        </div>
        <div>
          <dt className={LABEL}>Friction</dt>
          <dd className="m-0">{stage.friction}</dd>
        </div>
        <div>
          <dt className={LABEL}>Fix</dt>
          <dd className="m-0 font-semibold">{stage.fix}</dd>
        </div>
      </dl>
    </article>
  );
}
