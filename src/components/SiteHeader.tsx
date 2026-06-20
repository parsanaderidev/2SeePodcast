"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getLatestEpisode, navLinks } from "@/lib/data";
import { CloseIcon, MenuIcon, PlayIcon, SearchIcon } from "./Icons";
import { LogoMark } from "./LogoMark";
import { IconSurface } from "./ui/IconSurface";

function isNavActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const latest = getLatestEpisode();
  const onSearch = pathname === "/search";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        router.push("/search");
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const ease = [0.16, 1, 0.3, 1] as const;
  const headerState = onSearch ? "site-header--search" : scrolled ? "site-header--scrolled" : "";

  return (
    <header
      className={`site-header sticky top-0 z-50 w-full border-b border-border/40 transition-[background,backdrop-filter,box-shadow,border-color] duration-300 ${headerState}`}
    >
      <div className="header-shell relative flex h-[3.75rem] items-center gap-4 lg:h-16">
        <Link
          href="/"
          className="group flex shrink-0 items-center no-underline"
          aria-label="2See home"
        >
          <LogoMark
            variant="header"
            priority
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <nav
          className="header-nav-track absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-xl p-1 lg:flex"
          aria-label="Main"
        >
          {navLinks.map((link) => {
            const active = isNavActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                className={`header-nav-link rounded-lg ${
                  active ? "text-text" : "text-text-muted hover:text-text-secondary"
                }`}
              >
                {active &&
                  (reduced ? (
                    <span
                      className="absolute inset-0 rounded-lg border border-border/80 bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
                      aria-hidden
                    />
                  ) : (
                    <motion.span
                      layoutId="header-nav-active"
                      className="absolute inset-0 rounded-lg border border-border/80 bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden
                    />
                  ))}
                <span className="relative z-[1]">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/search"
            prefetch
            className={`group hidden items-center gap-2 rounded-xl border px-2.5 py-1.5 no-underline transition-all duration-200 md:flex ${
              onSearch
                ? "border-brand/40 bg-brand/10 text-text shadow-[0_0_28px_-12px_rgb(255_193_7/0.55)]"
                : "border-border/60 bg-surface/35 text-text-muted hover:border-border-strong hover:bg-surface/70 hover:text-text"
            }`}
            aria-label="Search"
            aria-current={onSearch ? "page" : undefined}
          >
            <SearchIcon
              size={14}
              strokeWidth={1.75}
              className={`shrink-0 transition-colors ${
                onSearch ? "text-brand" : "text-text-muted group-hover:text-text"
              }`}
            />
            <span className="text-xs font-medium">Search</span>
            <kbd className="hidden rounded-md border border-border/70 bg-bg/50 px-1.5 py-0.5 font-mono text-[9px] text-text-muted lg:inline">
              ⌘K
            </kbd>
          </Link>

          <IconSurface
            href="/search"
            size="sm"
            ariaLabel="Search"
            className={`!h-9 !w-9 !rounded-xl md:hidden ${
              onSearch
                ? "!border-brand/40 !bg-brand/10 !text-brand"
                : "!border-border/60 !bg-surface/30"
            }`}
          >
            <SearchIcon size={15} strokeWidth={1.75} />
          </IconSurface>

          <Link
            href={`/episodes/${latest.slug}`}
            prefetch
            className="group hidden items-center gap-2 rounded-xl bg-brand px-3.5 py-2 text-[11px] font-semibold tracking-tight text-bg no-underline shadow-[0_0_28px_-10px_rgb(255_193_7/0.6)] transition-all duration-200 hover:bg-[#ffd54f] active:scale-[0.97] sm:inline-flex"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-bg/15 transition-transform group-hover:scale-105">
              <PlayIcon size={10} />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span>Listen</span>
              <span className="mt-0.5 font-mono text-[9px] font-normal opacity-75">
                EP {String(latest.number).padStart(2, "0")}
              </span>
            </span>
          </Link>

          <IconSurface
            size="sm"
            ariaLabel={open ? "Close menu" : "Open menu"}
            ariaExpanded={open}
            onClick={() => setOpen(!open)}
            className={`!h-9 !w-9 !rounded-xl lg:hidden ${
              open
                ? "!border-brand/35 !bg-brand/10 !text-brand"
                : "!border-border/60 !bg-surface/30"
            }`}
          >
            {open ? (
              <CloseIcon size={15} strokeWidth={1.6} />
            ) : (
              <MenuIcon size={15} strokeWidth={1.6} />
            )}
          </IconSurface>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-[3.75rem] z-40 bg-bg/70 backdrop-blur-sm lg:hidden"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease }}
              className="header-mobile-panel relative z-50 overflow-hidden lg:hidden"
              aria-label="Mobile"
            >
              <ul className="header-shell space-y-1 py-3">
                <li>
                  <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    Discover
                  </p>
                </li>
                {navLinks.map((link) => {
                  const active = isNavActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium no-underline transition-colors ${
                          active
                            ? "border border-border/80 bg-surface text-text"
                            : "text-text-secondary hover:bg-surface/50 hover:text-text"
                        }`}
                      >
                        {link.label}
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                        )}
                      </Link>
                    </li>
                  );
                })}
                <li className="pt-2">
                  <Link
                    href="/search"
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-medium no-underline ${
                      onSearch
                        ? "border border-brand/30 bg-brand/10 text-text"
                        : "text-text-secondary hover:bg-surface/50 hover:text-text"
                    }`}
                  >
                    <SearchIcon size={15} strokeWidth={1.75} />
                    Search archive
                  </Link>
                </li>
                <li className="pt-3">
                  <Link
                    href={`/episodes/${latest.slug}`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-bg no-underline shadow-[0_0_32px_-12px_rgb(255_193_7/0.65)]"
                  >
                    <PlayIcon size={13} />
                    Listen · EP {String(latest.number).padStart(2, "0")}
                  </Link>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
