import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FeaturedTeardown } from "@/components/FeaturedTeardown";
import { TeardownGrid } from "@/components/TeardownCard";
import { getCards, getPublishedTeardowns } from "@/lib/content";

const H2 = "m-0 border-b-[6px] border-ink pb-4 font-display text-[36px] font-bold tracking-[-0.02em] sm:text-[44px]";

const JUDGING = [
  { title: "One job, three brands", body: "Same job, same tests, same order, every time. No feature checklists." },
  { title: "Plain English or it's broken", body: "If a customer has to decode it, it doesn't work. We score what's on screen." },
  { title: "Every problem gets a fix", body: "Tough on the experience, generous to the team. No criticism without a better way." },
];

const INDUSTRIES = ["Insurance", "Passports", "Driver licences", "Energy", "Telco"];

export default function Home() {
  const published = getPublishedTeardowns();
  const latest = published[0];
  const cards = getCards();
  const live = new Set(published.map((t) => t.industry));

  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto flex max-w-[1280px] flex-col gap-24 px-4 sm:px-8">
        <section className="flex flex-col gap-7 pt-14 sm:pt-20">
          <p className="label m-0 text-[14px] tracking-[0.12em] text-muted">Australian digital experiences, torn down</p>
          <h1 className="m-0 max-w-[1100px] font-display text-[clamp(56px,9vw,128px)] font-bold leading-[0.9] tracking-[-0.04em]">
            Let&apos;s tear them down!
          </h1>
          <p className="m-0 max-w-[720px] text-[19px] leading-normal sm:text-[22px]">
            We use a systematic process to analyse an app or website, assessing the user experience (UX), workflows, and
            strategy to see how it performs.
          </p>
          <div className="flex flex-wrap gap-4">
            {latest && (
              <Link href={`/teardowns/${latest.slug}`} className="btn-ink px-6 py-4 text-[14px]">
                Read the latest teardown
              </Link>
            )}
            <Link href="#subscribe" className="btn-line border-[3px] border-ink px-6 py-[13px] text-[14px]">
              See what subscribers get
            </Link>
          </div>
        </section>

        {latest && <FeaturedTeardown t={latest} />}

        <section id="latest" aria-labelledby="latest-h" className="flex scroll-mt-6 flex-col gap-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-[6px] border-ink pb-4">
            <h2 id="latest-h" className="m-0 font-display text-[36px] font-bold tracking-[-0.02em] sm:text-[44px]">
              Teardowns
            </h2>
            <Link href="/teardowns" className="label text-[13px] text-muted">
              All teardowns →
            </Link>
          </div>
          <TeardownGrid cards={cards} />
        </section>

        <section id="how" aria-labelledby="how-h" className="flex scroll-mt-6 flex-col gap-8">
          <h2 id="how-h" className={H2}>
            How we judge
          </h2>
          <ol className="m-0 grid list-none border-[3px] border-ink p-0 md:grid-cols-3">
            {JUDGING.map((j, i) => (
              <li
                key={j.title}
                className="flex flex-col gap-3.5 border-ink p-8 max-md:[&:not(:last-child)]:border-b-[3px] md:[&:not(:last-child)]:border-r-[3px]"
              >
                <span className="font-mono text-[14px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <strong className="font-display text-[26px] leading-tight">{j.title}</strong>
                <span className="text-[16px] leading-normal">{j.body}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="industries" aria-labelledby="ind-h" className="flex scroll-mt-6 flex-col gap-6">
          <h2 id="ind-h" className={H2}>
            Industries
          </h2>
          <ul className="label m-0 flex list-none flex-wrap gap-3 p-0 text-[15px] tracking-[0.08em]">
            {INDUSTRIES.map((name) =>
              live.has(name) ? (
                <li key={name}>
                  <Link href="#latest" className="btn-ink px-5 py-3.5">
                    {name}
                  </Link>
                </li>
              ) : (
                <li key={name} className="inline-flex min-h-11 items-center border-[3px] border-ink px-5 py-[11px]">
                  {name} · Soon
                </li>
              ),
            )}
          </ul>
        </section>

        <section id="subscribe" aria-labelledby="sub-h" className="on-ink grid scroll-mt-6 bg-ink text-ground lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-5 p-8 sm:p-12">
            <h2 id="sub-h" className="m-0 font-display text-[40px] font-bold leading-[0.95] tracking-[-0.03em] sm:text-[56px]">
              They tell you what launched. We tell you if it works.
            </h2>
            <p className="m-0 max-w-[520px] text-[18px] leading-[1.55] text-on-ink">
              For CX, digital and product teams who need to see the experience, not another feature deck.
            </p>
          </div>
          <div className="flex flex-col gap-4 border-ground p-8 max-lg:border-t-[3px] sm:p-12 lg:border-l-[3px]">
            <h3 className="label m-0 text-[13px] font-normal text-on-ink">Free</h3>
            <p className="m-0 text-[17px] leading-normal">
              Journey line, top three fixes and the taste critique for every teardown.
            </p>
            <h3 className="label m-0 mt-2 text-[13px] font-normal text-on-ink">Subscribers · [PRICE]</h3>
            <p className="m-0 text-[17px] leading-normal">
              Every stage and screen, ranked opportunities, who does it better, and alerts when a journey changes.
            </p>
            <a
              href="#"
              className="label mt-3 inline-flex min-h-11 items-center self-start bg-ground px-6 py-4 text-[14px] tracking-[0.08em] text-ink no-underline hover:bg-paper hover:text-ink"
            >
              Subscribe
            </a>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
