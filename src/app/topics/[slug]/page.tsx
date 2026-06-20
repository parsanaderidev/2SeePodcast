import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeCard } from "@/components/EpisodeCard";
import { ArrowRightIcon } from "@/components/Icons";
import { TopicCard, TopicPill } from "@/components/topics/TopicCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { getEpisodesByTopic } from "@/lib/data/episodes";
import { getRelatedTopics, getTopic, getTopicStats, topics } from "@/lib/data/topics";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return { title: topic.label, description: topic.summary };
}

export default async function TopicDetailPage({ params }: Props) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const topicEpisodes = getEpisodesByTopic(slug);
  const { count, totalMinutes, latest } = getTopicStats(topic.slug);
  const relatedTopics = getRelatedTopics(topic.slug);
  const otherTopics = topics.filter((t) => t.slug !== topic.slug && !relatedTopics.some((r) => r.slug === t.slug));

  return (
    <>
      <section
        className="rail-section border-b border-rail bg-bg-elevated"
        style={{
          backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${topic.accentColor} 10%, transparent) 0%, transparent 46%)`,
        }}
      >
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-text-muted">
              <Link href="/topics" prefetch className="no-underline transition-colors hover:text-text">
                Topics
              </Link>
              <span>/</span>
              <span className="text-text">{topic.label}</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(240px,320px)] lg:gap-14">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-bg/50 font-mono text-sm font-medium"
                    style={{ color: topic.accentColor }}
                  >
                    #
                  </span>
                  <p className="label !text-text-muted">Topic</p>
                </div>
                <h1 className="display mb-5 !text-[clamp(2rem,5vw,3.25rem)]">{topic.label}</h1>
                <p className="mb-4 max-w-2xl text-[1.0625rem] leading-relaxed text-text-secondary">
                  {topic.description}
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-text-muted">{topic.summary}</p>
              </div>

              <aside className="rounded-2xl border border-rail bg-surface/30 p-6">
                <p className="label mb-4">At a glance</p>
                <dl className="space-y-4">
                  <div>
                    <dt className="text-xs text-text-muted">Episodes</dt>
                    <dd className="font-mono text-2xl font-medium text-text">{count}</dd>
                  </div>
                  {count > 0 && (
                    <>
                      <div>
                        <dt className="text-xs text-text-muted">Total runtime</dt>
                        <dd className="font-mono text-lg text-accent">{totalMinutes} min</dd>
                      </div>
                      {latest && (
                        <div className="border-t border-rail pt-4">
                          <dt className="mb-1 text-xs text-text-muted">Latest episode</dt>
                          <dd>
                            <Link
                              href={`/episodes/${latest.slug}`}
                              prefetch
                              className="group inline-flex items-center gap-1.5 text-sm font-medium text-text no-underline hover:text-brand"
                            >
                              {latest.title}
                              <ArrowRightIcon
                                size={12}
                                strokeWidth={1.65}
                                className="transition-transform group-hover:translate-x-0.5"
                              />
                            </Link>
                          </dd>
                        </div>
                      )}
                    </>
                  )}
                </dl>
              </aside>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="rail-section border-b border-rail">
        <div className="page-shell section-pad-sm">
          {topicEpisodes.length === 0 ? (
            <div className="rounded-2xl border border-rail bg-surface/25 px-6 py-14 text-center">
              <p className="mb-2 text-lg font-medium text-text">No episodes here yet</p>
              <p className="mb-8 text-sm text-text-muted">
                We&apos;re building out this topic — explore others in the meantime.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {topics
                  .filter((t) => t.slug !== topic.slug)
                  .slice(0, 4)
                  .map((t) => (
                    <TopicPill key={t.slug} topic={t} />
                  ))}
              </div>
            </div>
          ) : (
            <>
              <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="label mb-2">Episodes</p>
                  <h2 className="heading text-text">
                    {count} conversation{count !== 1 ? "s" : ""} on {topic.label}
                  </h2>
                </div>
                <Link
                  href="/episodes"
                  prefetch
                  className="text-sm font-medium text-accent no-underline hover:text-brand"
                >
                  Full catalog →
                </Link>
              </div>

              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {topicEpisodes.map((episode) => (
                  <EpisodeCard key={episode.slug} episode={episode} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {(relatedTopics.length > 0 || otherTopics.length > 0) && (
        <section className="rail-section border-b border-rail bg-bg-elevated">
          <div className="page-shell section-pad-sm">
            {relatedTopics.length > 0 && (
              <div className="mb-12">
                <p className="label mb-3">Related</p>
                <h2 className="heading mb-6 text-text">Often explored together</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedTopics.map((related) => (
                    <TopicPill key={related.slug} topic={related} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="label mb-3">Keep exploring</p>
              <h2 className="heading mb-8 text-text">More topic areas</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(relatedTopics.length > 0 ? otherTopics : topics.filter((t) => t.slug !== topic.slug))
                  .slice(0, 3)
                  .map((t) => (
                    <TopicCard key={t.slug} topic={t} />
                  ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
