import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="rail-section border-b border-rail">
      <div className="page-shell flex min-h-[50vh] flex-col justify-center py-20">
        <p className="label mb-3">404</p>
        <h1 className="heading mb-4 text-text">Page not found</h1>
        <p className="mb-8 max-w-md text-text-secondary">
          This page doesn&apos;t exist or may have moved. Pick a destination below.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-bg no-underline transition-opacity hover:opacity-90"
          >
            Home
          </Link>
          <Link
            href="/episodes"
            className="rounded-xl border border-rail bg-surface/40 px-4 py-2.5 text-sm font-medium text-text no-underline transition-colors hover:bg-surface-hover"
          >
            Episodes
          </Link>
          <Link
            href="/search"
            className="rounded-xl border border-rail bg-surface/40 px-4 py-2.5 text-sm font-medium text-text no-underline transition-colors hover:bg-surface-hover"
          >
            Search
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-text-muted no-underline hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
