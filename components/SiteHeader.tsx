import Link from "next/link";
import { REVIEW_MAILTO } from "@/lib/site";

const NAV = [
  { href: "/#latest", label: "Teardowns" },
  { href: "/#how", label: "How we judge" },
  { href: "/#about", label: "About" },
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
        <a href={REVIEW_MAILTO} className="btn-ink px-[18px] py-3 text-[14px]">
          Get a review
        </a>
      </nav>
    </header>
  );
}
