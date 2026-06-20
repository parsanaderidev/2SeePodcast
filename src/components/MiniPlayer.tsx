"use client";

import Link from "next/link";
import { useEffect } from "react";
import { formatProgressTime, usePlayerSafe } from "@/context/PlayerContext";
import { EpisodeCover } from "./EpisodeCover";
import { PauseIcon, PlayIcon } from "./Icons";
import { Waveform } from "./Waveform";

export function MiniPlayer() {
  const player = usePlayerSafe();

  useEffect(() => {
    document.body.style.paddingBottom = player?.episode ? "4.75rem" : "";
    return () => { document.body.style.paddingBottom = ""; };
  }, [player?.episode]);

  if (!player?.episode) return null;
  const { episode, playing, progress, toggle } = player;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-bg/90 backdrop-blur-2xl">
      <div className="player-shell flex items-center gap-4 py-3">
        <Link href={`/episodes/${episode.slug}`} className="flex min-w-0 flex-1 items-center gap-3 no-underline">
          <EpisodeCover pattern={episode.coverPattern} accent={episode.accentColor} number={episode.number} className="h-11 w-11 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text">{episode.title}</p>
            <p className="font-mono text-[11px] text-accent">
              {formatProgressTime(progress, episode.durationSeconds)} · {episode.duration}
            </p>
          </div>
        </Link>
        <div className="hidden w-32 md:block"><Waveform playing={playing} progress={progress} bars={18} /></div>
        <button type="button" onClick={toggle} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-bg transition-transform duration-200 hover:scale-105 active:scale-95" aria-label={playing ? "Pause" : "Play"}>
          {playing ? <PauseIcon size={15} /> : <PlayIcon size={17} />}
        </button>
      </div>
    </div>
  );
}
