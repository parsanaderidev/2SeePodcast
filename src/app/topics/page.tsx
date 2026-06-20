import Link from "next/link";
import { TopicCard } from "@/components/topics/TopicCard";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/FadeIn";
import { episodes } from "@/lib/data/episodes";
import {
  getFeaturedTopicSlugs,
  getTotalTopicCoverage,
  topics,
} from "@/lib/data/topics";

export const metadata = {
  title: "Topics",
  description: "Explore 2See episodes by topic — AI, startups, economics, and more.",
};

export default function TopicsPage() {
  const featuredSlugs = new Set(getFeaturedTopicSlugs());
  const featured = topics.filter((t) => featuredSlugs.has(t.slug));
  const rest = topics.filter((t) => !featuredSlugs.has(t.slug));

  return (
    <>
      <section className="rail-section hero-stage border-b border-rail">
        <div className="page-shell hero-pad">
          <FadeIn>
            <p className="label mb-4">Explore</p>
            <h1 className="display mb-5 max-w-3xl !text-[clamp(2.25rem,5vw,3.5rem)]">
              Seven lenses on the future
            </h1>
            <p className="mb-10 max-w-2xl text-[1.0625rem] leading-relaxed text-text-secondary">
              Every episode sits at the intersection of ideas — browse by domain to find
              conversations on AI, markets, product, science, and more.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rail bg-rail sm:grid-cols-4">
              {[
                { label: "Topic areas", value: String(topics.length) },
                { label: "Episodes", value: String(episodes.length) },
                { label: "Topic tags", value: String(getTotalTopicCoverage()) },
                { label: "Avg. depth", value: "48 min" },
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
            <p className="label mb-3">Most explored</p>
            <h2 className="heading mb-8 text-text">Start with these topics</h2>
          </FadeIn>

          <Stagger className="grid gap-5 lg:grid-cols-3">
            {featured.map((topic) => (
              <StaggerItem key={topic.slug} className="h-full">
                <TopicCard topic={topic} featured />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="rail-section border-b border-rail">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <p className="label mb-3">Full index</p>
            <h2 className="heading mb-8 text-text">All topic areas</h2>
          </FadeIn>

          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((topic) => (
              <StaggerItem key={topic.slug} className="h-full">
                <TopicCard topic={topic} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="rounded-2xl border border-rail bg-surface/25 p-7 sm:p-8">
              <p className="label mb-3">Prefer to browse everything?</p>
              <h2 className="heading mb-3 text-text">See the full episode catalog</h2>
              <p className="mb-6 max-w-lg text-sm leading-relaxed text-text-secondary">
                Filter by topic on the episodes page, or search across titles, guests, and
                highlights.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/episodes"
                  prefetch
                  className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-bg no-underline transition-opacity hover:opacity-90"
                >
                  All episodes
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
