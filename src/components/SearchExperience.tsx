"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { episodes } from "@/lib/data/episodes";
import { topics } from "@/lib/data/topics";
import type { SearchResult } from "@/lib/types";
import { groupSearchResults, searchAll } from "@/lib/search";
import {
  ArrowRightIcon,
  CloseIcon,
  HashIcon,
  PlayIcon,
  QuoteIcon,
  SearchIcon,
  SparkIcon,
  UserIcon,
} from "./Icons";

const SUGGESTIONS = ["AI", "startups", "agents", "economics", "future", "product"];

const typeStyles: Record<
  SearchResult["type"],
  { icon: ReactNode; accent: string }
> = {
  episode: {
    icon: <PlayIcon size={14} />,
    accent: "text-brand bg-brand/10 border border-brand/15",
  },
  highlight: {
    icon: <QuoteIcon size={14} strokeWidth={1.65} />,
    accent: "text-highlight bg-highlight-soft border border-highlight/15",
  },
  idea: {
    icon: <SparkIcon size={14} strokeWidth={1.65} />,
    accent: "text-accent bg-accent/10 border border-accent/15",
  },
  topic: {
    icon: <HashIcon size={14} strokeWidth={1.65} />,
    accent: "text-text bg-surface-hover border border-border/60",
  },
  guest: {
    icon: <UserIcon size={14} strokeWidth={1.65} />,
    accent: "text-text-secondary bg-surface border border-border/60",
  },
};

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => searchAll(deferredQuery), [deferredQuery]);
  const grouped = useMemo(() => groupSearchResults(results), [results]);
  const isStale = query !== deferredQuery;
  const trimmed = query.trim();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuery("");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={isStale ? "opacity-80 transition-opacity" : ""}>
      <div className="relative mb-8">
        <label htmlFor="search" className="sr-only">
          Search episodes, topics, guests, ideas
        </label>
        <div
          className={`search-field flex items-center gap-3 rounded-2xl border bg-surface/80 px-4 py-3.5 transition-all duration-200 ${
            trimmed
              ? "border-brand/40 shadow-[0_0_0_1px_rgb(255_193_7/0.15),0_12px_40px_-16px_rgb(255_193_7/0.35)]"
              : "border-rail shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
          }`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              trimmed
                ? "border-brand/25 bg-brand/10 text-brand"
                : "border-border/50 bg-bg/40 text-text-muted"
            }`}
          >
            <SearchIcon size={16} strokeWidth={1.75} />
          </span>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Episodes, topics, guests, ideas…"
            autoFocus
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-base text-text placeholder:text-text-muted focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-bg/50 text-text-muted transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text"
              aria-label="Clear search"
            >
              <CloseIcon size={14} strokeWidth={1.6} />
            </button>
          ) : (
            <kbd className="hidden shrink-0 rounded-lg border border-border/80 bg-bg/50 px-2 py-1 font-mono text-[10px] text-text-muted sm:inline">
              ESC
            </kbd>
          )}
        </div>
      </div>

      {trimmed === "" ? (
        <EmptySearch onPick={setQuery} />
      ) : results.length === 0 ? (
        <div className="rounded-2xl border border-rail bg-surface/40 px-6 py-14 text-center">
          <p className="mb-2 text-text">No results for &ldquo;{query}&rdquo;</p>
          <p className="mb-6 text-sm text-text-muted">Try a topic name, guest, or episode title.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.slice(0, 4).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="rounded-xl border border-rail bg-surface/50 px-3 py-1.5 text-sm text-text-secondary transition-colors hover:border-border-strong hover:text-text"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {Object.entries(grouped).map(([label, items]) => (
            <section key={label}>
              <h2 className="label mb-3">{label}</h2>
              <ul className="overflow-hidden rounded-2xl border border-rail bg-surface/30">
                {items.map((item, i) => (
                  <li key={item.id} className={i > 0 ? "border-t border-rail" : ""}>
                    <SearchResultRow item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function SearchResultRow({ item }: { item: SearchResult }) {
  const style = typeStyles[item.type];

  return (
    <Link
      href={item.href}
      prefetch
      className="group flex items-center gap-4 px-4 py-3.5 no-underline transition-colors hover:bg-surface-hover sm:px-5"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.accent}`}
      >
        {style.icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-text transition-colors group-hover:text-brand">
          {item.title}
        </span>
        {item.subtitle && (
          <span className="mt-0.5 block truncate text-xs text-text-muted">{item.subtitle}</span>
        )}
      </span>
      <ArrowRightIcon
        size={14}
        strokeWidth={1.65}
        className="shrink-0 text-text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </Link>
  );
}

function EmptySearch({ onPick }: { onPick: (q: string) => void }) {
  const featured = episodes.slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <p className="label mb-3">Try searching</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onPick(s)}
              className="inline-flex items-center gap-2 rounded-xl border border-rail bg-surface/40 px-3.5 py-2 text-sm text-text-secondary transition-all duration-200 hover:border-border-strong hover:bg-surface-hover hover:text-text"
            >
              <SearchIcon size={12} strokeWidth={1.65} className="text-text-muted" />
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label mb-3">Browse topics</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {topics.slice(0, 4).map((t) => (
            <Link
              key={t.slug}
              href={`/topics/${t.slug}`}
              prefetch
              className="group flex items-start gap-3 rounded-xl border border-rail bg-surface/30 px-4 py-3 no-underline transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-bg/40 text-text-muted transition-colors group-hover:border-brand/30 group-hover:text-brand">
                <HashIcon size={13} strokeWidth={1.65} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-text">{t.label}</span>
                <span className="mt-0.5 block text-xs text-text-muted line-clamp-1">{t.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <p className="label mb-3">Recent episodes</p>
        <ul className="overflow-hidden rounded-2xl border border-rail">
          {featured.map((ep, i) => (
            <li key={ep.slug} className={i > 0 ? "border-t border-rail" : ""}>
              <Link
                href={`/episodes/${ep.slug}`}
                prefetch
                className="group flex items-center gap-3 px-4 py-3 no-underline transition-colors hover:bg-surface-hover sm:px-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-brand/10 text-brand">
                  <PlayIcon size={12} />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium text-text">
                  EP {String(ep.number).padStart(2, "0")} · {ep.title}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-accent">{ep.duration}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
