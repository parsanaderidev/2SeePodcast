import Link from "next/link";
import { navLinks, siteCreator, siteMeta } from "@/lib/data";
import { topics } from "@/lib/data/topics";
import { LogoMark } from "./LogoMark";
import { PlatformLinks } from "./PlatformLinks";

export function SiteFooter() {
  return (
    <footer className="border-t border-rail bg-bg-elevated">
      <div className="page-shell py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-5 inline-flex no-underline">
              <LogoMark variant="footer" />
            </Link>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-text-secondary">{siteMeta.description}</p>
            <PlatformLinks compact />
          </div>
          <nav>
            <p className="label mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch className="text-sm text-text-secondary no-underline hover:text-text">{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/search" prefetch className="text-sm text-text-secondary no-underline hover:text-text">Search</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label mb-4">Topics</p>
            <ul className="space-y-2.5">
              {topics.map((t) => (
                <li key={t.slug}>
                  <Link href={`/topics/${t.slug}`} prefetch className="text-sm text-text-secondary no-underline hover:text-text">{t.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteMeta.name}. Crafted for curious minds.</p>
          <p>
            Site by{" "}
            <a
              href={siteCreator.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-text-secondary no-underline transition-colors hover:text-brand"
            >
              {siteCreator.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
