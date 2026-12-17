import Link from "next/link";
import type { Teardown } from "@/content/schema";
import { JourneyLine } from "./JourneyLine";
import { capturedLabel } from "@/lib/format";

export function FeaturedTeardown({ t }: { t: Teardown }) {
  return (
    <Link
      href={`/teardowns/${t.slug}`}
      className="group grid border-4 border-ink bg-surface lg:grid-cols-2 no-underline hover:text-ink"
    >
      <div className="flex min-w-0 flex-col gap-5 p-6 sm:p-10">
        <div className="label flex flex-wrap gap-3 text-[13px]">
          <span className="bg-ink px-2.5 py-1.5 text-ground">Latest</span>
          <span className="py-1.5 text-muted">
            {t.industry} · {t.product}
          </span>
        </div>
        <h2 className="m-0 font-display text-[44px] font-bold leading-[0.95] tracking-[-0.03em] sm:text-[64px] group-hover:underline">
          {t.job}
        </h2>
        <p className="m-0 max-w-[520px] text-[19px] leading-normal">{t.dek}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[13px] text-muted">
          <span>{t.brands.map((b) => b.name).join(" · ")}</span>
          <span>{capturedLabel(t.capturedOn)}</span>
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-4 border-t-4 border-ink bg-ground p-6 lg:border-t-0 lg:border-l-4 sm:p-10">
        <JourneyLine series={t.brands.map((b) => ({ name: b.name, scores: b.stages.map((s) => s.score) }))} names={t.brands[0].stages.map((s) => s.name)} title={`Journey line for ${t.job.toLowerCase()}`} />
        <div className="label text-[13px]">Read the teardown →</div>
      </div>
    </Link>
  );
}
