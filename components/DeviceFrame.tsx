import type { Channel, Screen, Stage } from "@/content/schema";
import { pad, scoreColor } from "@/lib/format";

interface Props {
  kind: Channel;
  stage: Stage;
  screen: Screen | undefined;
  urlPath: string;
  domain: string;
}

function Shot({ screen, fallback }: { screen: Screen | undefined; fallback: string }) {
  if (screen?.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={screen.src} alt={screen.alt} className="block h-full w-full object-cover object-top" />;
  }
  return (
    <div className="flex flex-1 items-center justify-center border-2 border-dashed border-rule-soft p-3 text-center font-mono text-[11px] text-muted">
      {screen?.alt ?? fallback}
    </div>
  );
}

export function DeviceFrame({ kind, stage, screen, urlPath, domain }: Props) {
  const n = pad(stage.num);
  const real = Boolean(screen?.src);

  if (kind === "app" || kind === "mobile-web") {
    return (
      <div className="flex h-[540px] w-[270px] shrink-0 flex-col gap-3.5 overflow-hidden rounded-[36px] border-[10px] border-ink bg-paper max-lg:h-[min(540px,42vh)] max-lg:w-[min(270px,21vh)] max-lg:rounded-[28px] max-lg:border-8" style={{ padding: real ? 0 : "36px 18px 18px" }}>
        {real ? (
          <Shot screen={screen} fallback="" />
        ) : (
          <>
            <div className="font-mono text-[11px] text-muted">SCREEN {n}</div>
            <div className="font-display text-[22px] font-bold leading-tight">{stage.name}</div>
            <div aria-hidden="true" className="h-2.5 w-4/5 bg-bar" />
            <div aria-hidden="true" className="h-2.5 w-3/5 bg-bar" />
            <Shot screen={screen} fallback={`[App screenshot ${n}]`} />
            <div aria-hidden="true" className="h-11 shrink-0 border-2 border-ink" style={{ background: scoreColor(stage.score) }} />
          </>
        )}
      </div>
    );
  }

  return (
    <div className="w-full border-[3px] border-ink bg-paper">
      <div className="flex items-center gap-2 border-b-[3px] border-ink px-3 py-2.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-ink" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-rule-soft" />
        <span className="ml-2 min-w-0 flex-1 truncate bg-ground px-2.5 py-1.5 font-mono text-[11px] text-muted">
          {domain}/{urlPath}
        </span>
      </div>
      <div className="flex h-[300px] flex-col gap-3 p-5 max-lg:h-[min(300px,32vh)]" style={{ padding: real ? 0 : undefined }}>
        {real ? (
          <Shot screen={screen} fallback="" />
        ) : (
          <>
            <div className="font-mono text-[11px] text-muted">SCREEN {n}</div>
            <div className="font-display text-[22px] font-bold leading-tight">{stage.name}</div>
            <Shot screen={screen} fallback={`[Browser screenshot ${n}]`} />
          </>
        )}
      </div>
    </div>
  );
}
