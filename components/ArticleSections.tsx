import type { Fix, TasteCritique as Taste, Access, BrandRun, Comparison, Ideal } from "@/content/schema";
import { REVIEW_MAILTO } from "@/lib/site";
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
  const cells = (f: Fix) => [
    ["Brand", f.brand ?? "All"],
    ["Stage", pad(f.stage)],
    ["Impact", levelLabel(f.impact)],
    ["Effort", levelLabel(f.effort)],
    ["Done better by", f.doneBetterBy ?? "—"],
  ];
  return (
    <>
      {/* Phones: one card per fix */}
      <ol className="m-0 flex list-none flex-col border-[3px] border-ink p-0 sm:hidden">
        {fixes.map((f, i) => (
          <li key={f.title} className={`flex flex-col gap-3 p-4 ${i ? "border-t-2 border-ink" : ""}`}>
            <strong className="text-[17px] leading-snug">{f.title}</strong>
            <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
              {cells(f).map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-[11px] text-muted">{k}</dt>
                  <dd className="m-0">{v}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
      {/* Wider screens: table */}
      <div className="overflow-x-auto border-[3px] border-ink max-sm:hidden" role="region" aria-label="Key opportunities table" tabIndex={0}>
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
                {cells(f).map(([k, v]) => (
                  <td key={k} className={`px-4 py-3.5 ${k === "Stage" ? "font-mono" : ""}`}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function TasteCritique({ taste }: { taste: Taste }) {
  return (
    <section aria-labelledby="taste-h" className="flex flex-col gap-4">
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
  const labels = brands[0].figures.map((f) => f.label);
  return (
    <div className="overflow-x-auto border-[3px] border-ink" role="region" aria-label="At a glance" tabIndex={0}>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <td className="hidden sm:table-cell" />
            {brands.map((b) => (
              <th key={b.name} scope="col" className="border-l-[3px] border-ink p-3 text-left font-display text-[17px] font-bold leading-tight sm:p-5 sm:text-[24px]">
                {b.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((l, li) => (
            <tr key={l} className="border-t-2 border-ink">
              <th scope="row" className="hidden p-5 text-left align-top text-[14px] font-normal text-muted sm:table-cell">
                {l}
              </th>
              {brands.map((b) => {
                const f = b.figures[li];
                return (
                  <td key={b.name} className="border-l-[3px] border-ink p-3 align-top sm:p-5">
                    <span className="block text-[12px] leading-tight text-muted sm:hidden">{l}</span>
                    <span className={`font-display text-[18px] font-bold leading-tight sm:text-[26px] ${f.flag ? "text-[#c4281c]" : ""}`}>{f.value}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ComparisonRow({ c }: { c: Comparison }) {
  return (
    <section className="flex flex-col gap-5">
      <h3 className="m-0 font-display text-[26px] font-bold tracking-[-0.02em]">{c.title}</h3>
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

export function IdealJourney({ ideal, names }: { ideal: Ideal; names: string[] }) {
  return (
    <section aria-labelledby="ideal-h" className="flex flex-col gap-5">
      <h3 id="ideal-h" className="m-0 font-display text-[26px] font-bold tracking-[-0.02em]">
        What good looks like
      </h3>
      <p className="m-0 max-w-[680px] border-l-[6px] border-ink pl-4 font-display text-[22px] font-bold leading-snug sm:text-[26px]">
        {ideal.headline}
      </p>
      <ol className="m-0 flex list-none flex-col border-[3px] border-ink p-0">
        {ideal.stages.map((st, i) => (
          <li key={st.num} className={`grid gap-4 p-5 sm:grid-cols-[9rem_1fr] sm:p-6 ${i ? "border-t-[3px] border-ink" : ""}`}>
            <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
              <span className="font-mono text-[14px] text-muted">{pad(st.num)}</span>
              <h4 className="m-0 font-display text-[22px] font-bold leading-tight">{names[i]}</h4>
            </div>
            <div className="flex flex-col gap-3">
              <p className="m-0 text-[18px] leading-normal">{st.state}</p>
              <div className="flex flex-col gap-2 border-t-2 border-rule-soft pt-3 text-[15px] leading-normal sm:flex-row sm:gap-6">
                <span className="shrink-0">
                  <span className="label mr-2 text-[12px] text-muted">Closest today</span>
                  {st.closest ?? "Nobody yet"}
                </span>
                <span>
                  <span className="label mr-2 text-[12px] text-muted">Try this</span>
                  <strong className="font-semibold">{st.tip}</strong>
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ReviewCta({ job }: { job: string }) {
  return (
    <section aria-labelledby="cta-h" className="on-ink flex flex-col gap-4 bg-ink p-8 text-ground sm:p-10">
      <h2 id="cta-h" className="m-0 font-display text-[30px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[40px]">
        Is this your journey?
      </h2>
      <p className="m-0 max-w-[560px] text-[17px] leading-normal text-on-ink">
        I can tear down how your customers {job.charAt(0).toLowerCase() + job.slice(1)} against your competitors, then sketch the
        ideal version with your team.
      </p>
      <a
        href={REVIEW_MAILTO}
        className="label mt-2 inline-flex min-h-11 items-center self-start bg-ground px-6 py-4 text-[14px] tracking-[0.08em] text-ink no-underline hover:bg-paper hover:text-ink"
      >
        Ask for a review
      </a>
    </section>
  );
}
