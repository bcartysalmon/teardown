"use client";

import { useEffect } from "react";
import type { BrandRun, Channel } from "@/content/schema";
import { useReader } from "./ReaderContext";
import { ScreenPanel } from "./ScreenPanel";

/**
 * Two-panel article layout. Owns scroll sync: the stage block nearest the top of
 * the viewport becomes the active stage.
 */
export function ReaderLayout({
  brands,
  channels,
  urlPath,
  children,
}: {
  brands: BrandRun[];
  channels: Channel[];
  urlPath: string;
  children: React.ReactNode;
}) {
  const { panelOpen, setActive, brand } = useReader();

  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    if (!blocks.length || !("IntersectionObserver" in window)) return;
    const inBand = new Set<HTMLElement>();
    // Band = top 35% of the viewport. The block that most recently crossed into it wins.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) inBand.add(el);
          else inBand.delete(el);
        }
        if (!inBand.size) return;
        // Prefer the lowest block whose top has passed the reading line; else the highest in the band.
        const line = window.innerHeight * 0.2;
        const tops = [...inBand].map((el) => ({ el, top: el.getBoundingClientRect().top }));
        const passed = tops.filter((t) => t.top <= line).sort((a, b) => b.top - a.top);
        const best = (passed[0] ?? tops.sort((a, b) => a.top - b.top)[0])?.el;
        if (best) setActive(Number(best.dataset.stage));
      },
      { rootMargin: "0px 0px -65% 0px", threshold: 0 },
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [setActive, brand]);

  return (
    <div className="mx-auto flex max-w-[1440px] items-start gap-10 px-4 pt-10 pb-20 sm:px-8 max-lg:pb-32">
      <main id="content" className="mx-auto flex min-w-0 max-w-[860px] flex-[999_1_560px] flex-col gap-14">
        {children}
      </main>
      {panelOpen && <ScreenPanel brands={brands} channels={channels} urlPath={urlPath} />}
    </div>
  );
}
