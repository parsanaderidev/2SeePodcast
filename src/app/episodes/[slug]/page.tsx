import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeCard } from "@/components/EpisodeCard";
import { EpisodeCover } from "@/components/EpisodeCover";
import { EpisodePlayer } from "@/components/EpisodePlayer";
import { PlatformLinks } from "@/components/PlatformLinks";
import { Tag } from "@/components/ui/Tag";
import { episodes, getEpisode, getRelatedEpisodes } from "@/lib/data/episodes";
import { getHighlightsByEpisode } from "@/lib/data/highlights";
import { getTopicLabel } from "@/lib/data/topics";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ t?: string }> };

export async function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) return {};
  return { title: `EP ${ep.number}: ${ep.title}`, description: ep.description };
}

export default async function EpisodeDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { t } = await searchParams;
  const episode = getEpisode(slug);
  if (!episode) notFound();

  const related = getRelatedEpisodes(episode.relatedSlugs);
  const episodeHighlights = getHighlightsByEpisode(slug);
  const highlightTexts = new Set(episodeHighlights.map((h) => h.text));
  const extraQuotes = episode.quotes.filter((q) => !highlightTexts.has(q.text));
  const startAt = t ? parseInt(t, 10) : undefined;

  return (
    <>
      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad !pb-16 !pt-12">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-16">
            <header>
              <p className="label mb-4">
                Episode {episode.number} · Season 1
              </p>
              <h1 className="display mb-6 !text-[clamp(2rem,5vw,3rem)]">{episode.title}</h1>
              <div className="mb-6 flex flex-wrap gap-2">
                {episode.topics.map((topic) => (
                  <Link key={topic} href={`/topics/${topic}`} className="no-underline">
                    <Tag>{getTopicLabel(topic)}</Tag>
                  </Link>
                ))}
              </div>
              <div className="mb-8 flex flex-wrap gap-x-3 font-mono text-sm text-accent">
                <span>{episode.duration}</span>
                <span>·</span>
                <span>{episode.publishedAt}</span>
                {episode.guest && (
                  <>
                    <span>·</span>
                    <span>Guest: {episode.guest}</span>
                  </>
                )}
              </div>
              <EpisodePlayer episode={episode} large startAt={startAt} />
              <div className="mt-6">
                <PlatformLinks />
              </div>
            </header>

            <div className="lg:sticky lg:top-24">
              <EpisodeCover
                pattern={episode.coverPattern}
                accent={episode.accentColor}
                number={episode.number}
                className="aspect-square rounded-[1.25rem] border border-border shadow-[0_32px_80px_-32px_rgb(0_0_0/0.7)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rail-section border-b border-rail">
        <div className="page-narrow section-pad !pt-16">
        <p className="mb-12 text-[1.125rem] leading-[1.75] text-text-secondary">{episode.summary}</p>

        {episode.keyMoments.length > 0 && (
          <section className="mb-12">
            <h2 className="label mb-5">Key Moments</h2>
            <ul className="space-y-2">
              {episode.keyMoments.map((m) => (
                <li key={m.time}>
                  <Link
                    href={`/episodes/${episode.slug}?t=${m.seconds}`}
                    className="card-hover flex items-center gap-4 px-5 py-4 no-underline"
                  >
                    <span className="shrink-0 rounded-md bg-brand/10 px-2.5 py-1 font-mono text-xs font-medium text-brand">
                      {m.time}
                    </span>
                    <span className="text-sm text-text-secondary">{m.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(episodeHighlights.length > 0 || extraQuotes.length > 0) && (
          <section className="mb-12">
            <h2 className="label mb-5">From this episode</h2>
            <div className="space-y-4">
              {episodeHighlights.map((item) => (
                <blockquote key={item.id} className="card p-6">
                  {item.timestamp && (
                    <span className="mb-2 inline-block font-mono text-xs text-highlight">
                      {item.timestamp}
                    </span>
                  )}
                  <p className="text-lg leading-relaxed text-text">&ldquo;{item.text}&rdquo;</p>
                  {item.speaker && (
                    <cite className="mt-3 block text-sm not-italic text-text-muted">
                      — {item.speaker}
                    </cite>
                  )}
                </blockquote>
              ))}
              {extraQuotes.map((q, i) => (
                <blockquote key={`q-${i}`} className="card p-6">
                  <p className="text-lg leading-relaxed text-text">&ldquo;{q.text}&rdquo;</p>
                  {q.speaker && (
                    <cite className="mt-3 block text-sm not-italic text-text-muted">
                      — {q.speaker}
                    </cite>
                  )}
                </blockquote>
              ))}
            </div>
          </section>
        )}

        <section className="card mb-12 p-6">
          <h2 className="label mb-5">People</h2>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-text-muted">Hosts</p>
              <div className="flex flex-wrap gap-2">
                {episode.hosts.map((host) => (
                  <span
                    key={host}
                    className="inline-flex items-center gap-2 rounded-xl border border-rail bg-surface/40 px-3 py-2 text-sm font-medium text-text"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/10 text-xs font-semibold text-brand">
                      {host[0]}
                    </span>
                    {host}
                  </span>
                ))}
              </div>
            </div>
            {episode.guest && (
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.12em] text-text-muted">Guest</p>
                <span className="inline-flex items-center gap-2 rounded-xl border border-rail bg-surface/40 px-3 py-2 text-sm font-medium text-text">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-xs font-semibold text-accent">
                    {episode.guest[0]}
                  </span>
                  {episode.guest}
                </span>
              </div>
            )}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mb-12">
            <h2 className="heading mb-8">Up next</h2>
            <div className="grid gap-8 sm:grid-cols-2">
              {related.map((ep) => (
                <EpisodeCard key={ep.slug} episode={ep} />
              ))}
            </div>
          </section>
        )}

        {episode.transcript && (
          <details className="card">
            <summary className="cursor-pointer px-6 py-4 text-sm font-medium text-text-secondary hover:text-text">
              Full transcript
            </summary>
            <div className="border-t border-border px-6 py-5">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-text-muted">
                {episode.transcript}
              </pre>
            </div>
          </details>
        )}
        </div>
      </section>
    </>
  );
}
