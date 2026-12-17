"use client";

import type { BrandRun } from "@/content/schema";
import { useReader } from "./ReaderContext";
import { StageBlock } from "./StageBlock";

/** Brand tabs plus the active brand's stage blocks. Shares the active brand with the screens panel. */
export function BrandStages({ brands }: { brands: BrandRun[] }) {
  const { brand, setBrand, setActive } = useReader();
  const run = brands[brand];
  return (
    <>
      {brands.length > 1 && (
        <div role="tablist" aria-label="Brand" className="flex w-max max-w-full flex-wrap border-2 border-ink">
          {brands.map((b, i) => (
            <button
              key={b.name}
              type="button"
              role="tab"
              id={`brand-tab-${i}`}
              aria-selected={brand === i}
              aria-controls="brand-stages"
              onClick={() => {
                setBrand(i);
                setActive(0);
              }}
              className={`label min-h-11 px-4 text-[13px] tracking-[0.08em] ${brand === i ? "bg-ink text-ground" : "bg-transparent hover:bg-paper"}`}
            >
              {b.name}
            </button>
          ))}
        </div>
      )}
      <div id="brand-stages" role="tabpanel" aria-labelledby={`brand-tab-${brand}`} className="flex flex-col gap-4">
        {run.stages.map((s, i) => (
          <StageBlock key={`${run.name}-${s.num}`} stage={s} index={i} />
        ))}
      </div>
    </>
  );
}
