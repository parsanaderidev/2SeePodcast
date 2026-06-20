import Link from "next/link";
import { EpisodeCard } from "@/components/EpisodeCard";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { ArrowRightIcon } from "@/components/Icons";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/FadeIn";
import {
  episodes,
  getEpisodeCatalogStats,
  getFeaturedEpisode,
  getLatestEpisode,
} from "@/lib/data/episodes";
import { podcastHosts } from "@/lib/data/site";

export const metadata = {
  title: "Episodes",
  description:
    "Browse all 2See episodes — weekly conversations on policy, technology, science, economics, leadership, and global affairs.",
};

export default function EpisodesPage() {
  const stats = getEpisodeCatalogStats();
  const featured = getFeaturedEpisode();
  const latest = getLatestEpisode();
  const rest = episodes.filter((episode) => episode.slug !== featured.slug);

  return (
    <>
      <section className="rail-section hero-stage border-b border-rail">
        <div className="page-shell hero-pad">
          <FadeIn>
            <p className="label mb-4">Catalog</p>
            <h1 className="display mb-5 max-w-3xl !text-[clamp(2.25rem,5vw,3.5rem)]">
              Every conversation, start to finish
            </h1>
            <p className="mb-10 max-w-2xl text-[1.0625rem] leading-relaxed text-text-secondary">
              Long-form episodes hosted by {stats.hostsLabel} — unpacking ideas from Stanford and Harvard across policy, technology, science, economics, leadership, and global affairs.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rail bg-rail sm:grid-cols-4">
              {[
                { label: "Episodes", value: String(stats.count) },
                { label: "Season", value: String(stats.season) },
                { label: "Total runtime", value: `${stats.totalMinutes}m` },
                { label: "With guests", value: String(stats.guestCount) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-surface/40 px-5 py-5 backdrop-blur-sm sm:px-6 sm:py-6"
                >
                  <p className="font-mono text-2xl font-medium tracking-tight text-text sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <p className="label mb-3">Featured</p>
            <h2 className="heading mb-8 text-text">Start here</h2>
          </FadeIn>
          <FeaturedSection episode={featured} />
        </div>
      </section>

      <section className="rail-section border-b border-rail">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="label mb-2">Full catalog</p>
                <h2 className="heading text-text">Season {stats.season}</h2>
                <p className="mt-2 text-sm text-text-secondary">
                  Hosted by {podcastHosts.join(" & ")} · ~{stats.avgMinutes} min average
                </p>
              </div>
              {latest.slug !== featured.slug && (
                <Link
                  href={`/episodes/${latest.slug}`}
                  prefetch
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent no-underline hover:text-brand"
                >
                  Latest: {latest.title}
                  <ArrowRightIcon
                    size={14}
                    strokeWidth={1.65}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )}
            </div>
          </FadeIn>

          <Stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((episode) => (
              <StaggerItem key={episode.slug}>
                <EpisodeCard episode={episode} showMeta />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="rounded-2xl border border-rail bg-surface/25 p-7 sm:p-8">
              <p className="label mb-3">Explore differently</p>
              <h2 className="heading mb-3 text-text">Browse by topic or search the archive</h2>
              <p className="mb-6 max-w-lg text-sm leading-relaxed text-text-secondary">
                Jump into AI, startups, economics, and more — or search across guests, ideas,
                and highlights.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/topics"
                  prefetch
                  className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-bg no-underline transition-opacity hover:opacity-90"
                >
                  Browse topics
                </Link>
                <Link
                  href="/search"
                  prefetch
                  className="rounded-xl border border-rail bg-bg/40 px-4 py-2.5 text-sm font-medium text-text no-underline transition-colors hover:border-border-strong hover:bg-surface-hover"
                >
                  Search archive
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
