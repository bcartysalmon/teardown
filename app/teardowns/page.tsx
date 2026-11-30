import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TeardownGrid } from "@/components/TeardownCard";
import { getCards } from "@/lib/content";

export const metadata: Metadata = {
  title: "All teardowns",
  description: "Every published Teardown, plus what's coming next.",
};

export default function TeardownsIndex() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto flex max-w-[1280px] flex-col gap-24 px-4 pt-14 sm:px-8">
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 border-b-[6px] border-ink pb-4">
            <p className="label m-0 text-[14px] tracking-[0.12em] text-muted">One job, three brands, every stage scored</p>
            <h1 className="m-0 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.03em] sm:text-[72px]">Teardowns</h1>
          </div>
          <h2 className="sr-only">Published and upcoming</h2>
          <TeardownGrid cards={getCards()} />
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
