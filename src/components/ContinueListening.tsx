"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ListeningProgress } from "@/lib/types";
import { formatProgressTime, getListeningHistory } from "@/lib/listening-progress";
import { EpisodeCover } from "./EpisodeCover";
import { getEpisode } from "@/lib/data/episodes";
import { FadeIn } from "./motion/FadeIn";
import { PlayIcon } from "./Icons";

export function ContinueListening() {
  const [history, setHistory] = useState<ListeningProgress[]>([]);

  useEffect(() => {
    const refresh = () => setHistory(getListeningHistory().filter((h) => h.progress > 2 && h.progress < 98));
    refresh();
    window.addEventListener("2see-progress-update", refresh);
    return () => window.removeEventListener("2see-progress-update", refresh);
  }, []);

  if (history.length === 0) return null;

  return (
    <section className="rail-section border-b border-rail bg-bg-elevated py-12">
      <div className="page-shell">
        <FadeIn>
          <p className="label mb-6">Resume</p>
        </FadeIn>
        <div className="scrollbar-hide -mx-1 flex gap-4 overflow-x-auto px-1">
          {history.map((item) => {
            const ep = getEpisode(item.slug);
            if (!ep) return null;
            return (
              <Link
                key={item.slug}
                href={`/episodes/${item.slug}`}
                className="card-hover flex w-[280px] shrink-0 flex-col gap-4 p-4 no-underline"
              >
                <EpisodeCover pattern={ep.coverPattern} accent={ep.accentColor} number={ep.number} className="h-[100px] rounded-xl" />
                <div>
                  <p className="mb-2 line-clamp-2 text-sm font-medium leading-snug text-text">{item.title}</p>
                  <div className="mb-2 h-1 overflow-hidden rounded-full bg-border">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${item.progress}%` }} />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-accent">{formatProgressTime(item.progress, item.durationSeconds)}</span>
                    <span className="flex items-center gap-1 text-brand"><PlayIcon size={10} /> Resume</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
