"use client";

import { useEffect, useRef, useState } from "react";
import type { BrandRun, Channel } from "@/content/schema";
import { useReader } from "./ReaderContext";
import { DeviceFrame } from "./DeviceFrame";
import { ScorePill } from "./ScorePill";
import { pad, scoreColor, scoreLabel } from "@/lib/format";

const STEP_MS = 1800;

interface Props {
  brands: BrandRun[];
  channels: Channel[];
  urlPath: string;
}

export function ScreenPanel({ brands, channels, urlPath }: Props) {
  const { active, setActive, showStage, setPanelOpen, sheetOpen, setSheetOpen, brand, setBrand } = useReader();
  const run = brands[brand];
  const stages = run.stages;
  const [device, setDevice] = useState<Channel>(channels[0] ?? "mobile-web");
  const [playing, setPlaying] = useState(false);
  const dragY = useRef<number | null>(null);

  const last = stages.length - 1;
  const cur = stages[active];
  const screen = cur.screens.find((s) => s.channel === device);

  // Playback: advance every 1.8s, stop on the last stage.
  useEffect(() => {
    if (!playing) return;
    if (active >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setActive(active + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, active, last, setActive]);

  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (active >= last) setActive(0);
    setSheetOpen(true);
    setPlaying(true);
  };

  const close = () => {
    setPlaying(false);
    setPanelOpen(false);
  };

  // Bottom sheet: swipe up on the handle to open, down to close.
  const onPointerDown = (e: React.PointerEvent) => (dragY.current = e.clientY);
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragY.current === null) return;
    const dy = e.clientY - dragY.current;
    dragY.current = null;
    if (dy < -30) setSheetOpen(true);
    else if (dy > 30) setSheetOpen(false);
  };

  const seg = (on: boolean) =>
    `label min-h-11 px-3 text-[13px] tracking-[0.08em] ${on ? "bg-ink text-ground" : "bg-transparent text-ink hover:bg-paper"}`;

  return (
    <aside
      id="screens-panel"
      aria-label="Journey screens"
      className={[
        "z-40 flex flex-col border-[3px] border-ink bg-surface",
        // Desktop: sticky column
        "lg:sticky lg:top-6 lg:max-w-[460px] lg:flex-[1_1_380px] lg:gap-5 lg:p-5",
        // Mobile: bottom sheet
        "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:border-x-0 max-lg:border-b-0 max-lg:px-4 max-lg:pb-[max(16px,env(safe-area-inset-bottom))]",
        sheetOpen ? "max-lg:max-h-[88vh] max-lg:overflow-y-auto" : "",
      ].join(" ")}
    >
      {/* Mobile handle */}
      <button
        type="button"
        className="flex min-h-14 w-full touch-none items-center gap-3 py-2 text-left lg:hidden"
        aria-expanded={sheetOpen}
        aria-controls="screens-panel-body"
        onClick={() => setSheetOpen(!sheetOpen)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <span aria-hidden="true" className="absolute top-1.5 left-1/2 h-1 w-10 -translate-x-1/2 bg-rule-soft" />
        <span className="font-mono text-[13px] text-muted">{run.name} · {pad(cur.num)}</span>
        <strong className="min-w-0 flex-1 truncate text-[16px]">{cur.name}</strong>
        <span aria-hidden="true" className="size-3.5 shrink-0 border-2 border-ink" style={{ background: scoreColor(cur.score) }} />
        <span className="label shrink-0 text-[12px]">{sheetOpen ? "Hide ↓" : "Screens ↑"}</span>
      </button>

      <div id="screens-panel-body" className={`flex flex-col gap-5 ${sheetOpen ? "" : "max-lg:hidden"}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {brands.length > 1 && (
              <div role="group" aria-label="Brand" className="flex flex-wrap border-2 border-ink">
                {brands.map((b, i) => (
                  <button key={b.name} type="button" aria-pressed={brand === i} onClick={() => { setPlaying(false); setBrand(i); }} className={seg(brand === i)}>
                    {b.name}
                  </button>
                ))}
              </div>
            )}
            {channels.length > 1 && (
              <div role="group" aria-label="Device" className="flex border-2 border-ink">
                {channels.map((d) => (
                  <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)} className={seg(device === d)}>
                    {d === "app" ? "App" : d === "web" ? "Web" : "Mobile"}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Hide screens"
            className="flex size-11 items-center justify-center border-2 border-ink bg-transparent hover:bg-paper"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>

        <div className="flex justify-center">
          <DeviceFrame kind={device} stage={cur} screen={screen} urlPath={urlPath} domain={run.domain} />
        </div>

        <div className="flex flex-col gap-1.5" aria-live="polite">
          <div className="flex items-baseline justify-between gap-3">
            <strong className="text-[16px]">
              <span className="sr-only">Stage {pad(cur.num)}: </span>
              {cur.name}
            </strong>
            <ScorePill score={cur.score} />
          </div>
          <span className="text-[15px] leading-[1.45]">{cur.friction}</span>
        </div>

        <div className="flex gap-2">
          {stages.map((s, i) => (
            <button
              key={s.num}
              type="button"
              onClick={() => showStage(i)}
              aria-label={`Go to stage ${pad(s.num)}, ${s.name}, ${scoreLabel(s.score)}`}
              aria-current={i === active ? "step" : undefined}
              className="relative h-11 min-w-0 flex-1 bg-transparent p-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 border-2 border-ink"
                style={{ background: scoreColor(s.score), opacity: i === active ? 1 : 0.45 }}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => showStage(active - 1)}
            aria-label="Previous stage"
            className="size-12 shrink-0 border-2 border-ink bg-transparent text-[18px] hover:bg-paper"
          >
            ←
          </button>
          <button type="button" onClick={togglePlay} aria-pressed={playing} className="btn-ink h-12 flex-1 border-2 border-ink text-[13px] tracking-[0.1em]">
            {playing ? "Pause" : "Play journey"}
          </button>
          <button
            type="button"
            onClick={() => showStage(active + 1)}
            aria-label="Next stage"
            className="size-12 shrink-0 border-2 border-ink bg-transparent text-[18px] hover:bg-paper"
          >
            →
          </button>
          <span className="min-w-14 text-right font-mono text-[13px]" aria-label={`Stage ${active + 1} of ${stages.length}`}>
            {pad(active + 1)} / {pad(stages.length)}
          </span>
        </div>
      </div>
    </aside>
  );
}
