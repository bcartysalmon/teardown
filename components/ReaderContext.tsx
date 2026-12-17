"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface ReaderState {
  active: number;
  setActive: (i: number) => void;
  /** Set a stage from an explicit action (button, strip, playback): opens the panel too. */
  showStage: (i: number) => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  /** Mobile bottom sheet expanded. */
  sheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
  count: number;
  brand: number;
  setBrand: (b: number) => void;
}

const Ctx = createContext<ReaderState | null>(null);

export function ReaderProvider({ count, children }: { count: number; children: React.ReactNode }) {
  const [active, setActiveRaw] = useState(0);
  const [panelOpen, setPanelOpen] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [brand, setBrand] = useState(0);

  const setActive = useCallback((i: number) => setActiveRaw(((i % count) + count) % count), [count]);
  const showStage = useCallback(
    (i: number) => {
      setActive(i);
      setPanelOpen(true);
      setSheetOpen(true);
    },
    [setActive],
  );

  const value = useMemo(
    () => ({ active, setActive, showStage, panelOpen, setPanelOpen, sheetOpen, setSheetOpen, count, brand, setBrand }),
    [active, setActive, showStage, panelOpen, sheetOpen, count, brand],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useReader() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useReader must be used inside ReaderProvider");
  return v;
}

export function PanelToggle() {
  const { panelOpen, setPanelOpen } = useReader();
  return (
    <button
      type="button"
      onClick={() => setPanelOpen(!panelOpen)}
      aria-controls="screens-panel"
      aria-expanded={panelOpen}
      className="btn-line border-2 border-ink px-4 py-2.5 text-[13px]"
    >
      {panelOpen ? "Hide screens" : "Show screens"}
    </button>
  );
}
