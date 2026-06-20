import Link from "next/link";
import type { Highlight } from "@/lib/types";
import { ArrowRightIcon } from "../Icons";
import { FadeIn, Stagger, StaggerItem } from "../motion/FadeIn";

type HighlightsBentoProps = {
  highlights: Highlight[];
  variant?: "home" | "full";
};

export function HighlightsBento({ highlights, variant = "home" }: HighlightsBentoProps) {
  const [featured, ...rest] = highlights;
  const secondary = rest.slice(0, 3);

  if (variant === "full") {
    return (
      <div>
        <FadeIn>
          <p className="label mb-3">Moments</p>
          <h1 className="display mb-4 !text-[clamp(2rem,5vw,3rem)]">Ideas worth saving</h1>
          <p className="mb-12 max-w-lg text-text-secondary">
            Pull quotes from every conversation — tap to jump to that moment.
          </p>
        </FadeIn>
        <Stagger className="grid gap-4 md:grid-cols-2">
          {highlights.map((h) => (
            <StaggerItem key={h.id} className="h-full">
              <MomentCard highlight={h} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    );
  }

  return (
    <div>
      <FadeIn>
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label mb-3">Moments</p>
            <h2 className="heading text-text">Ideas worth saving</h2>
          </div>
          <Link
            href="/highlights"
            prefetch
            className="group inline-flex items-center gap-1.5 text-sm text-text-muted no-underline transition-colors hover:text-brand"
          >
            View all
            <ArrowRightIcon
              size={14}
              strokeWidth={1.65}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </FadeIn>

      <div className="flex flex-col gap-5">
        {featured && (
          <FadeIn>
            <FeaturedMoment highlight={featured} />
          </FadeIn>
        )}

        {secondary.length > 0 && (
          <Stagger className="overflow-hidden rounded-2xl border border-rail bg-surface/20">
            {secondary.map((h, i) => (
              <StaggerItem key={h.id}>
                <MomentRow highlight={h} showDivider={i > 0} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </div>
  );
}

function FeaturedMoment({ highlight }: { highlight: Highlight }) {
  return (
    <Link
      href={`/episodes/${highlight.episodeSlug}?t=${highlight.seconds}`}
      prefetch
      className="group relative block overflow-hidden rounded-2xl border border-rail bg-surface/30 p-6 no-underline transition-all duration-300 hover:border-border-strong hover:bg-surface/50 sm:p-8"
    >
      <span
        className="pointer-events-none absolute -left-0.5 top-3 font-serif text-[4.5rem] leading-none text-brand/15 select-none sm:text-[5.5rem]"
        aria-hidden
      >
        &ldquo;
      </span>
      <blockquote className="relative">
        <span className="mb-4 inline-block rounded-lg border border-highlight/20 bg-highlight-soft px-2.5 py-1 font-mono text-[11px] text-highlight">
          {highlight.timestamp}
        </span>
        <p className="mb-5 max-w-3xl text-[clamp(1.25rem,2.5vw,1.75rem)] font-medium leading-[1.4] tracking-tight text-text transition-colors duration-300 group-hover:text-brand/90">
          {highlight.text}
        </p>
        {highlight.speaker && (
          <p className="text-sm text-text-muted">{highlight.speaker}</p>
        )}
        <p className="mt-6 flex items-center gap-3 border-t border-rail pt-5 text-xs text-text-muted">
          <span className="min-w-0 truncate">{highlight.episodeTitle}</span>
          <ArrowRightIcon
            size={14}
            strokeWidth={1.65}
            className="ml-auto shrink-0 text-text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand"
          />
        </p>
      </blockquote>
    </Link>
  );
}

function MomentRow({
  highlight,
  showDivider = false,
}: {
  highlight: Highlight;
  showDivider?: boolean;
}) {
  return (
    <Link
      href={`/episodes/${highlight.episodeSlug}?t=${highlight.seconds}`}
      prefetch
      className={`group flex flex-col gap-3 px-4 py-4 no-underline transition-colors hover:bg-surface-hover sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-4 ${
        showDivider ? "border-t border-rail" : ""
      }`}
    >
      <span className="shrink-0 rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1 font-mono text-[11px] font-medium text-brand sm:w-[4.5rem] sm:text-center">
        {highlight.timestamp}
      </span>
      <span className="min-w-0 flex-1">
        <p className="text-sm leading-relaxed text-text-secondary transition-colors group-hover:text-text line-clamp-2">
          &ldquo;{highlight.text}&rdquo;
        </p>
        {highlight.speaker && (
          <p className="mt-1 text-xs text-text-muted">{highlight.speaker}</p>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-2 text-[11px] text-text-muted sm:max-w-[9rem] sm:justify-end">
        <span className="truncate">{highlight.episodeTitle}</span>
        <ArrowRightIcon
          size={12}
          strokeWidth={1.65}
          className="shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-brand sm:opacity-60"
        />
      </span>
    </Link>
  );
}

function MomentCard({ highlight }: { highlight: Highlight }) {
  return (
    <Link
      href={`/episodes/${highlight.episodeSlug}?t=${highlight.seconds}`}
      prefetch
      className="group flex h-full flex-col rounded-2xl border border-rail bg-surface/30 p-6 no-underline transition-all duration-300 hover:border-border-strong hover:bg-surface/50"
    >
      <span className="mb-4 inline-flex w-fit rounded-lg border border-highlight/20 bg-highlight-soft px-2.5 py-1 font-mono text-[11px] text-highlight">
        {highlight.timestamp}
      </span>
      <p className="mb-4 flex-1 text-[1.0625rem] leading-relaxed text-text-secondary transition-colors group-hover:text-text">
        &ldquo;{highlight.text}&rdquo;
      </p>
      {highlight.speaker && (
        <p className="mb-4 text-sm text-text-muted">{highlight.speaker}</p>
      )}
      <p className="mt-auto flex items-center gap-2 border-t border-rail pt-4 text-xs text-text-muted">
        <span className="min-w-0 truncate">{highlight.episodeTitle}</span>
        <ArrowRightIcon
          size={12}
          strokeWidth={1.65}
          className="ml-auto shrink-0 transition-all group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </p>
    </Link>
  );
}
