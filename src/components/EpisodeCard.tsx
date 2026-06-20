import Link from "next/link";
import type { Episode } from "@/lib/types";
import { getTopicLabel } from "@/lib/data/topics";
import { EpisodeCover } from "./EpisodeCover";
import { PlayIcon } from "./Icons";
import { Tag } from "./ui/Tag";

type EpisodeCardProps = {
  episode: Episode;
  priority?: boolean;
  showMeta?: boolean;
};

export function EpisodeCard({ episode, priority = false, showMeta = false }: EpisodeCardProps) {
  return (
    <Link href={`/episodes/${episode.slug}`} className="group flex flex-col no-underline">
      <div className="relative mb-5 overflow-hidden rounded-[1.25rem]">
        <EpisodeCover
          pattern={episode.coverPattern}
          accent={episode.accentColor}
          number={episode.number}
          className="aspect-square transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-bg/0 transition-all duration-300 group-hover:bg-bg/20">
          <span className="flex h-11 w-11 scale-95 items-center justify-center rounded-xl bg-brand text-bg opacity-0 shadow-[0_0_28px_-6px_rgb(255_193_7/0.7)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
            <PlayIcon size={16} />
          </span>
        </div>
        {priority && (
          <span className="absolute left-3 top-3">
            <Tag variant="highlight">Featured</Tag>
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-mono text-[11px] text-accent">
          EP {String(episode.number).padStart(2, "0")} · {episode.duration}
        </p>
        <h3 className="line-clamp-2 text-[0.9375rem] font-semibold leading-snug tracking-tight text-text transition-colors group-hover:text-brand">
          {episode.title}
        </h3>
        {showMeta && (
          <p className="text-xs text-text-muted">
            {episode.guest ? `Guest: ${episode.guest}` : `Hosts: ${episode.hosts.join(" & ")}`}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {episode.topics.slice(0, 2).map((t) => (
            <Tag key={t}>{getTopicLabel(t)}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
