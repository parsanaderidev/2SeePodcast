import Link from "next/link";
import type { Episode } from "@/lib/types";
import { getTopicLabel } from "@/lib/data/topics";
import { EpisodeCover } from "../EpisodeCover";
import { FadeIn } from "../motion/FadeIn";
import { PlayIcon } from "../Icons";
import { Tag } from "../ui/Tag";

type FeaturedSectionProps = {
  episode: Episode;
};

export function FeaturedSection({ episode }: FeaturedSectionProps) {
  return (
    <FadeIn>
      <Link
        href={`/episodes/${episode.slug}`}
        className="group relative block overflow-hidden rounded-[1.5rem] border border-border bg-surface no-underline"
      >
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden lg:min-h-[400px]">
            <EpisodeCover
              pattern={episode.coverPattern}
              accent={episode.accentColor}
              number={episode.number}
              className="absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-bg shadow-[0_0_40px_-8px_rgb(255_193_7/0.75)]">
                <PlayIcon size={20} />
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5 p-8 lg:p-12">
            <Tag variant="brand">Featured · Episode {episode.number}</Tag>
            <h2 className="heading text-text transition-colors duration-200 group-hover:text-brand">
              {episode.title}
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-text-secondary">
              {episode.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {episode.topics.map((t) => (
                <Tag key={t}>{getTopicLabel(t)}</Tag>
              ))}
            </div>
            <div className="flex items-center gap-4 pt-2">
              <span className="flex items-center gap-2 text-sm font-medium text-brand">
                <PlayIcon size={14} /> Listen now
              </span>
              <span className="font-mono text-xs text-accent">{episode.duration}</span>
            </div>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}
