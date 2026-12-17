import type { Fix, TasteCritique as Taste, Access, BrandRun, Comparison } from "@/content/schema";
import { cap, levelLabel, pad } from "@/lib/format";

export const H2 = "m-0 font-display text-[32px] font-bold tracking-[-0.02em] sm:text-[36px]";

export function AccessLabel({ access, extra }: { access: Access; extra?: string }) {
  const text = [access === "subscriber" ? "Subscribers" : null, extra].filter(Boolean).join(" · ");
  if (!text) return null;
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
            <span className="text-[16px] leading-normal">{f.detail}</span>
            {f.brand && <span className="label mt-auto pt-1 text-[12px] text-muted">{f.brand}</span>}
          </li>
        ))}
      </ol>
    </>
  );
}

export function OpportunitiesTable({ fixes }: { fixes: Fix[] }) {
  return (
    <div className="overflow-x-auto border-[3px] border-ink" role="region" aria-label="Key opportunities table" tabIndex={0}>
      <table className="w-full min-w-[680px] border-collapse text-[16px]">
        <thead>
          <tr className="label bg-ink text-left text-[12px] text-ground">
            {["Fix", "Brand", "Stage", "Impact", "Effort", "Done better by"].map((h) => (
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
              <td className="px-4 py-3.5">{f.brand ?? "All"}</td>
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
        Taste critique · {taste.brand}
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

export function Verdict({ headline, body }: { headline: string; body: string }) {
  return (
    <div className="border-4 border-ink bg-paper p-6">
      <p className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[40px]">{headline}</p>
      <p className="m-0 text-[17px] leading-normal">{body}</p>
    </div>
  );
}

export function AtAGlance({ brands }: { brands: BrandRun[] }) {
  return (
    <div className="grid border-[3px] border-ink [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
      {brands.map((b) => (
        <div key={b.name} className="flex flex-col gap-3.5 border-ink p-5 max-md:[&:not(:last-child)]:border-b-[3px] md:[&:not(:last-child)]:border-r-[3px]">
          <h3 className="m-0 font-display text-[24px] font-bold">{b.name}</h3>
          <dl className="m-0 grid gap-2.5">
            {b.figures.map((f) => (
              <div key={f.label}>
                <dt className="text-[13px] text-muted">{f.label}</dt>
                <dd className={`m-0 font-display text-[26px] font-bold leading-tight ${f.flag ? "text-[#c4281c]" : ""}`}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

export function ComparisonRow({ c }: { c: Comparison }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className={H2}>{c.title}</h2>
      <p className="m-0 text-[17px] leading-normal">{c.intro}</p>
      <div className="grid gap-3.5 max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto sm:grid-cols-3 max-sm:[grid-template-columns:repeat(3,minmax(150px,1fr))]">
        {c.items.map((it) => (
          <figure key={it.brand} className="m-0 flex snap-start flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.src} alt={it.alt} loading="lazy" className="block w-full border-[3px] border-ink bg-paper" />
            <figcaption className="text-[14px] leading-snug">
              <b className="block font-display text-[17px]">{it.brand}</b>
              {it.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
