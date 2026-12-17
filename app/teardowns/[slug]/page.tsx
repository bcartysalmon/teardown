import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JourneyLine } from "@/components/JourneyLine";
import { BrandStages } from "@/components/BrandStages";
import { ReaderProvider, PanelToggle } from "@/components/ReaderContext";
import { ReaderLayout } from "@/components/ReaderLayout";
import { AccessLabel, AtAGlance, ComparisonRow, H2, OpportunitiesTable, TasteCritique, TopFixes, Verdict } from "@/components/ArticleSections";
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
  const names = t.brands[0].stages.map((s) => s.name);
  const brandNames = t.brands.map((b) => b.name);

  return (
    <ReaderProvider count={names.length}>
      <SiteHeader />
      <ReaderLayout brands={t.brands} channels={t.channels} urlPath="">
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
            <span>{brandNames.join(" · ")}</span>
            <span>{capturedLabel(t.capturedOn)}</span>
            <span>{channels}</span>
          </div>
          <p className="m-0 max-w-[680px] text-[18px] leading-[1.55] sm:text-[20px]">{t.intro}</p>
          <Verdict headline={t.verdict.headline} body={t.verdict.body} />
        </section>

        {t.brands.length > 1 && t.brands[0].figures.length > 0 && (
          <section aria-labelledby="glance-h" className="flex flex-col gap-5">
            <h2 id="glance-h" className={H2}>
              At a glance
            </h2>
            <AtAGlance brands={t.brands} />
          </section>
        )}

        <section aria-labelledby="summary-h" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="summary-h" className={H2}>
              The journey line
            </h2>
            <AccessLabel access="free" />
          </div>
          <div className="border-[3px] border-ink bg-surface px-4 pt-6 pb-4 sm:px-6">
            <JourneyLine
              size="lg"
              series={t.brands.map((b) => ({ name: b.name, scores: b.stages.map((s) => s.score) }))}
              names={names}
              title={`Journey line for ${t.job.toLowerCase()}`}
            />
          </div>
          <p className="m-0 text-[15px] text-muted">Each stage scored out of 5. Higher is easier.</p>
          <TopFixes fixes={t.topFixes} />
        </section>

        <section aria-labelledby="journey-h" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="journey-h" className={H2}>
              Stage by stage
            </h2>
            <AccessLabel access={t.access.journey} extra="Tap a stage to see its screen" />
          </div>
          <BrandStages brands={t.brands} />
        </section>

        {t.comparisons.map((c) => (
          <ComparisonRow key={c.title} c={c} />
        ))}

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

        <p className="m-0 font-mono text-[13px] leading-relaxed text-muted">Method: {t.method}</p>

        <SiteFooter />
      </ReaderLayout>
    </ReaderProvider>
  );
}
