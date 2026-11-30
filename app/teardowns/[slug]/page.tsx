import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JourneyLine } from "@/components/JourneyLine";
import { StageBlock } from "@/components/StageBlock";
import { ReaderProvider, PanelToggle } from "@/components/ReaderContext";
import { ReaderLayout } from "@/components/ReaderLayout";
import { AccessLabel, H2, OpportunitiesTable, TasteCritique, TopFixes } from "@/components/ArticleSections";
import { getPublishedTeardowns, getTeardown } from "@/lib/content";
import { capturedLabel, channelLabel } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedTeardowns().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTeardown((await params).slug);
  if (!t) return {};
  return { title: t.job, description: t.dek, openGraph: { title: `${t.job} · Teardown`, description: t.dek } };
}

export default async function TeardownPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTeardown((await params).slug);
  if (!t) notFound();

  const channels = t.channels.map(channelLabel).join(" · ");

  return (
    <ReaderProvider count={t.stages.length}>
      <SiteHeader />
      <ReaderLayout stages={t.stages} channels={t.channels} urlPath={t.slug}>
        <section aria-labelledby="title" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="label m-0 text-[14px] tracking-[0.12em] text-muted">
              {t.industry} · {t.product} · {channels}
            </p>
            <PanelToggle />
          </div>
          <h1 id="title" className="m-0 font-display text-[52px] font-bold leading-[0.95] tracking-[-0.03em] sm:text-[72px]">
            {t.job}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[14px] text-muted">
            <span>{t.brands.join(" · ")}</span>
            <span>{capturedLabel(t.capturedOn)}</span>
            <span>{channels}</span>
            <span className="label bg-ink px-2.5 py-1.5 tracking-[0.08em] text-ground">Taste: {t.taste.verdict}</span>
          </div>
          <p className="m-0 max-w-[680px] text-[18px] leading-[1.55] sm:text-[20px]">{t.intro}</p>
        </section>

        <section aria-labelledby="summary-h" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="summary-h" className={H2}>
              Summary
            </h2>
            <AccessLabel access="free" />
          </div>
          <div className="border-[3px] border-ink bg-surface px-4 pt-6 pb-4 sm:px-6">
            <JourneyLine
              size="lg"
              scores={t.stages.map((s) => s.score)}
              names={t.stages.map((s) => s.name)}
              title={`Journey line for ${t.job.toLowerCase()}`}
            />
          </div>
          <TopFixes fixes={t.topFixes} />
        </section>

        <section aria-labelledby="journey-h" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="journey-h" className={H2}>
              The journey
            </h2>
            <AccessLabel access={t.access.journey} extra="Tap a stage to see its screen" />
          </div>
          {t.stages.map((s, i) => (
            <StageBlock key={s.num} stage={s} index={i} />
          ))}
        </section>

        <section aria-labelledby="opps-h" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="opps-h" className={H2}>
              Key opportunities
            </h2>
            <AccessLabel access={t.access.opportunities} />
          </div>
          <OpportunitiesTable fixes={t.opportunities} />
        </section>

        <TasteCritique taste={t.taste} />

        <p className="m-0 font-mono text-[13px] leading-relaxed text-muted">METHOD — {t.method}</p>

        <SiteFooter />
      </ReaderLayout>
    </ReaderProvider>
  );
}
