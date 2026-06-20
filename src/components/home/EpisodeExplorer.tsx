"use client";

import { useMemo, useState } from "react";
import type { Episode, TopicSlug } from "@/lib/types";
import { EpisodeCard } from "../EpisodeCard";
import { FadeIn } from "../motion/FadeIn";
import { Stagger, StaggerItem } from "../motion/FadeIn";
import { SectionHeader } from "../ui/SectionHeader";

type EpisodeExplorerProps = {
  episodes: Episode[];
  topics: { slug: TopicSlug; label: string }[];
};

export function EpisodeExplorer({ episodes, topics }: EpisodeExplorerProps) {
  const [active, setActive] = useState<TopicSlug | null>(null);

  const filtered = useMemo(() => {
    if (!active) return episodes;
    return episodes.filter((e) => e.topics.includes(active));
  }, [episodes, active]);

  return (
    <div>
      <FadeIn>
        <SectionHeader
          label="Catalog"
          title="All Episodes"
          description="Six conversations. Zero filler."
          action={{ href: "/episodes", label: "Full catalog" }}
        />
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mb-12 flex flex-wrap gap-2">
          <FilterChip active={!active} onClick={() => setActive(null)}>All</FilterChip>
          {topics.map((t) => (
            <FilterChip
              key={t.slug}
              active={active === t.slug}
              onClick={() => setActive(active === t.slug ? null : t.slug)}
            >
              {t.label}
            </FilterChip>
          ))}
        </div>
      </FadeIn>

      <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ep) => (
          <StaggerItem key={ep.slug}>
            <EpisodeCard episode={ep} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
        active
          ? "border-brand/50 bg-brand/10 text-brand"
          : "border-border text-text-secondary hover:border-border-strong hover:text-text"
      }`}
    >
      {children}
    </button>
  );
}
