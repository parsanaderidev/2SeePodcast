"use client";

import { useEffect, useState } from "react";
import type { Episode } from "@/lib/types";
import { formatProgressTime, usePlayer } from "@/context/PlayerContext";
import { getEpisodeProgress, saveListeningProgress } from "@/lib/listening-progress";
import { EpisodeCover } from "./EpisodeCover";
import { PauseIcon, PlayIcon } from "./Icons";
import { Waveform } from "./Waveform";

type EpisodePlayerProps = {
  episode: Episode;
  large?: boolean;
  startAt?: number;
};

export function EpisodePlayer({ episode, large = false, startAt }: EpisodePlayerProps) {
  const { play, toggle, playing, progress, episode: active, seek } = usePlayer();
  const [saved, setSaved] = useState(0);
  const isActive = active?.slug === episode.slug;
  const display = isActive ? progress : saved;

  useEffect(() => {
    let p = getEpisodeProgress(episode.slug);
    if (startAt && episode.durationSeconds) p = (startAt / episode.durationSeconds) * 100;
    setSaved(p);
    if (startAt) seek(p);
  }, [episode.slug, episode.durationSeconds, startAt, seek]);

  useEffect(() => {
    if (!isActive || !playing) return;
    const id = setInterval(() => {
      saveListeningProgress({ slug: episode.slug, title: episode.title, progress, durationSeconds: episode.durationSeconds, coverGradient: episode.coverGradient });
      window.dispatchEvent(new CustomEvent("2see-progress-update"));
    }, 2000);
    return () => clearInterval(id);
  }, [isActive, playing, progress, episode]);

  const handlePlay = () => {
    if (isActive) toggle();
    else { if (saved > 0) seek(saved); play(episode); }
  };

  return (
    <div className="card overflow-hidden">
      {large && (
        <EpisodeCover pattern={episode.coverPattern} accent={episode.accentColor} number={episode.number} className="aspect-[2/1] w-full" />
      )}
      <div className="p-6 md:p-8">
        <div className="mb-6 flex items-center gap-5">
          <button type="button" onClick={handlePlay} className={`flex ${large ? "h-[4.5rem] w-[4.5rem]" : "h-14 w-14"} shrink-0 items-center justify-center rounded-2xl bg-brand text-bg shadow-[0_0_40px_-10px_rgb(255_193_7/0.6)] transition-transform duration-200 hover:scale-105 active:scale-95`} aria-label={playing && isActive ? "Pause" : "Play"}>
            {playing && isActive ? <PauseIcon size={large ? 22 : 18} /> : <PlayIcon size={large ? 24 : 20} />}
          </button>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs text-accent">EP {String(episode.number).padStart(2, "0")}</p>
            <p className="truncate text-lg font-semibold text-text">{episode.title}</p>
          </div>
        </div>
        <Waveform playing={playing && isActive} progress={display} bars={large ? 48 : 32} />
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${display}%` }} />
        </div>
        <div className="mt-2 flex justify-between font-mono text-xs text-accent">
          <span>{formatProgressTime(display, episode.durationSeconds)}</span>
          <span>{episode.duration}</span>
        </div>
      </div>
    </div>
  );
}
