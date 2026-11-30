import Link from "next/link";

const NAV = [
  { href: "/#latest", label: "Teardowns" },
  { href: "/#industries", label: "Industries" },
  { href: "/#how", label: "How we judge" },
];

export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b-[6px] border-ink px-4 py-5 sm:px-8">
      <Link href="/" className="font-display text-[26px] font-bold tracking-[-0.02em] no-underline">
        Teardown
      </Link>
      <nav aria-label="Main" className="label flex flex-wrap items-center gap-x-6 gap-y-1 text-[14px] tracking-[0.08em]">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center no-underline">
            {n.label}
          </Link>
        ))}
        <Link href="/#subscribe" className="btn-ink px-[18px] py-3 text-[14px]">
          Subscribe
        </Link>
      </nav>
    </header>
  );
}
