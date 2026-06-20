import Link from "next/link";
import type { Topic } from "@/lib/types";
import { getTopicStats } from "@/lib/data/topics";
import { ArrowRightIcon, HashIcon } from "../Icons";

type TopicCardProps = {
  topic: Topic;
  featured?: boolean;
};

export function TopicCard({ topic, featured = false }: TopicCardProps) {
  const { count, latest } = getTopicStats(topic.slug);

  return (
    <Link
      href={`/topics/${topic.slug}`}
      prefetch
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border no-underline transition-all duration-300 hover:border-border-strong ${
        featured
          ? "border-rail bg-surface/40 p-7 sm:p-8"
          : "border-rail bg-surface/25 p-6 hover:bg-surface/45 sm:p-7"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${topic.accentColor}, transparent)`,
        }}
      />
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-35"
        style={{ backgroundColor: topic.accentColor }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-bg/50 transition-colors group-hover:border-border-strong"
          style={{ color: topic.accentColor }}
        >
          <HashIcon size={16} strokeWidth={1.75} />
        </span>
        <span className="rounded-lg border border-border/60 bg-bg/40 px-2.5 py-1 font-mono text-[10px] text-text-muted">
          {count} ep{count !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="relative mt-5 flex flex-1 flex-col">
        <h2
          className={`mb-2 font-semibold tracking-tight text-text transition-colors group-hover:text-brand ${
            featured ? "text-2xl" : "text-lg"
          }`}
        >
          {topic.label}
        </h2>
        <p
          className={`leading-relaxed text-text-secondary ${
            featured ? "text-sm line-clamp-3" : "text-sm line-clamp-2"
          }`}
        >
          {topic.description}
        </p>

        {latest && (
          <p className="mt-4 border-t border-rail pt-4 text-xs text-text-muted">
            <span className="text-text-secondary">Latest · </span>
            {latest.title}
          </p>
        )}

        <span className="mt-auto flex items-center gap-1.5 pt-5 text-xs font-medium text-text-muted transition-colors group-hover:text-brand">
          Explore topic
          <ArrowRightIcon
            size={12}
            strokeWidth={1.65}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

type TopicPillProps = {
  topic: Topic;
  active?: boolean;
};

export function TopicPill({ topic, active = false }: TopicPillProps) {
  return (
    <Link
      href={`/topics/${topic.slug}`}
      prefetch
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium no-underline transition-all duration-200 ${
        active
          ? "border-brand/45 bg-brand/10 text-brand"
          : "border-rail bg-surface/30 text-text-secondary hover:border-border-strong hover:bg-surface-hover hover:text-text"
      }`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: topic.accentColor }}
      />
      {topic.label}
    </Link>
  );
}
