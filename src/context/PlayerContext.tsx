"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Episode } from "@/lib/types";
import {
  formatProgressTime,
  getEpisodeProgress,
  saveListeningProgress,
} from "@/lib/listening-progress";

type PlayerState = {
  episode: Episode | null;
  playing: boolean;
  progress: number;
  play: (episode: Episode) => void;
  toggle: () => void;
  pause: () => void;
  seek: (percent: number) => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const play = useCallback((ep: Episode) => {
    setEpisode(ep);
    setProgress(getEpisodeProgress(ep.slug));
    setPlaying(true);
  }, []);

  const pause = useCallback(() => setPlaying(false), []);

  const toggle = useCallback(() => setPlaying((p) => !p), []);

  const seek = useCallback((percent: number) => {
    setProgress(Math.min(100, Math.max(0, percent)));
  }, []);

  useEffect(() => {
    if (!playing || !episode) return;

    const interval = window.setInterval(() => {
      setProgress((p) => {
        const next = p >= 100 ? 100 : p + 0.3;
        if (next >= 100) setPlaying(false);
        saveListeningProgress({
          slug: episode.slug,
          title: episode.title,
          progress: next,
          durationSeconds: episode.durationSeconds,
          coverGradient: episode.coverGradient,
        });
        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [playing, episode]);

  const value = useMemo(
    () => ({ episode, playing, progress, play, toggle, pause, seek }),
    [episode, playing, progress, play, toggle, pause, seek],
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}

export function usePlayerSafe() {
  return useContext(PlayerContext);
}

export { formatProgressTime };
