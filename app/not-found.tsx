import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-24 sm:px-8">
        <p className="label m-0 text-[14px] text-muted">404</p>
        <h1 className="m-0 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.03em]">Nothing to tear down here.</h1>
        <Link href="/" className="btn-ink self-start px-6 py-4 text-[14px]">
          Back to Teardown
        </Link>
      </main>
    </>
  );
}
