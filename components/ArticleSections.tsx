import type { Fix, TasteCritique as Taste, Access } from "@/content/schema";
import { cap, levelLabel, pad } from "@/lib/format";

export const H2 = "m-0 font-display text-[32px] font-bold tracking-[-0.02em] sm:text-[36px]";

export function AccessLabel({ access, extra }: { access: Access; extra?: string }) {
  const text = [access === "subscriber" ? "Subscribers" : "Free", extra].filter(Boolean).join(" · ");
  return <span className="label text-[12px] tracking-[0.12em] text-muted">{text}</span>;
}

export function TopFixes({ fixes }: { fixes: Fix[] }) {
  return (
    <>
      <h3 className="label m-0 mt-2 text-[14px] tracking-[0.12em]">Top three fixes</h3>
      <ol className="m-0 grid list-none gap-4 p-0 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
        {fixes.map((f, i) => (
          <li key={f.title} className="flex flex-col gap-2.5 border-[3px] border-ink p-5">
            <span aria-hidden="true" className="font-display text-[40px] font-bold leading-none">
              {i + 1}
            </span>
            <strong className="text-[18px] leading-snug">{f.title}</strong>
            <span className="text-[16px] leading-normal">
              {f.detail} Stage {pad(f.stage)}.
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

export function OpportunitiesTable({ fixes }: { fixes: Fix[] }) {
  return (
    <div className="overflow-x-auto border-[3px] border-ink" role="region" aria-label="Key opportunities table" tabIndex={0}>
      <table className="w-full min-w-[560px] border-collapse text-[16px]">
        <thead>
          <tr className="label bg-ink text-left text-[12px] text-ground">
            {["Fix", "Stage", "Impact", "Effort", "Done better by"].map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {fixes.map((f) => (
            <tr key={f.title} className="border-t-2 border-ink">
              <td className="px-4 py-3.5">{f.title}</td>
              <td className="px-4 py-3.5 font-mono">{pad(f.stage)}</td>
              <td className="px-4 py-3.5">{levelLabel(f.impact)}</td>
              <td className="px-4 py-3.5">{levelLabel(f.effort)}</td>
              <td className="px-4 py-3.5">{f.doneBetterBy ?? <span aria-label="None yet">—</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function TasteCritique({ taste }: { taste: Taste }) {
  return (
    <section aria-labelledby="taste-h" className="flex flex-col gap-4 border-t-[6px] border-ink pt-8">
      <h2 id="taste-h" className="label m-0 text-[14px] font-normal tracking-[0.12em] text-muted">
        Taste critique
      </h2>
      <p className="m-0 font-display text-[72px] font-bold leading-[0.9] tracking-[-0.04em] sm:text-[96px]">{cap(taste.verdict)}.</p>
      <ul className="m-0 flex max-w-[680px] flex-col gap-2.5 pl-5 text-[17px] leading-normal">
        <li>
          <strong>The moment:</strong> {lower(taste.moment)}
        </li>
        <li>
          <strong>What they got right:</strong> {lower(taste.gotRight)}
        </li>
        <li>
          <strong>What gave it away:</strong> {lower(taste.gaveItAway)}
        </li>
        <li>
          <strong>The fix in one line:</strong> {taste.fixInOneLine}
        </li>
      </ul>
    </section>
  );
}
