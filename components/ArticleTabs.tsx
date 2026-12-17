"use client";

import { useState } from "react";
import { useReader } from "./ReaderContext";

/**
 * Compresses the long middle of an article into tabs. Panels are rendered on the
 * server and only hidden here, so all content stays in the page for search and print.
 */
export function ArticleTabs({ labels, children }: { labels: string[]; children: React.ReactNode[] }) {
  const [tab, setTab] = useState(0);
  const { setActive } = useReader();

  const select = (i: number) => {
    setTab(i);
    setActive(0);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (tab + (e.key === "ArrowRight" ? 1 : -1) + labels.length) % labels.length;
    select(next);
    document.getElementById(`atab-${next}`)?.focus();
  };

  return (
    <section aria-label="Teardown detail" className="flex flex-col gap-6">
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="Sections" onKeyDown={onKey} className="flex w-max border-b-[6px] border-ink">
          {labels.map((l, i) => (
            <button
              key={l}
              id={`atab-${i}`}
              type="button"
              role="tab"
              aria-selected={tab === i}
              aria-controls={`apanel-${i}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => select(i)}
              className={`label min-h-12 whitespace-nowrap px-3 text-[13px] sm:px-4 tracking-[0.08em] ${tab === i ? "bg-ink text-ground" : "bg-transparent hover:bg-paper"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      {children.map((c, i) => (
        <div key={labels[i]} id={`apanel-${i}`} role="tabpanel" aria-labelledby={`atab-${i}`} hidden={tab !== i} className="flex flex-col gap-10">
          {c}
        </div>
      ))}
    </section>
  );
}
