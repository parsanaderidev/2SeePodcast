"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Episode } from "@/lib/types";
import { formatProgressTime, usePlayer } from "@/context/PlayerContext";
import { getEpisodeProgress, saveListeningProgress } from "@/lib/listening-progress";
import { getTopicLabel } from "@/lib/data/topics";
import { EpisodeCover } from "../EpisodeCover";
import { PauseIcon, PlayIcon } from "../Icons";
import { PlatformLinks } from "../PlatformLinks";
import { Button } from "../ui/Button";
import { Waveform } from "../Waveform";

type HeroSectionProps = {
  episode: Episode;
  tagline: string;
  subtitle: string;
};

export function HeroSection({ episode, tagline, subtitle }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const { play, toggle, playing, progress, episode: active } = usePlayer();
  const [saved, setSaved] = useState(0);
  const [mounted, setMounted] = useState(false);

  const isActive = active?.slug === episode.slug;
  const displayProgress = isActive ? progress : saved;
  const isContinuing = mounted && displayProgress > 2 && displayProgress < 98;

  useEffect(() => {
    setMounted(true);
    setSaved(getEpisodeProgress(episode.slug));
  }, [episode.slug]);

  useEffect(() => {
    if (!isActive || !playing) return;
    const id = setInterval(() => {
      saveListeningProgress({
        slug: episode.slug,
        title: episode.title,
        progress,
        durationSeconds: episode.durationSeconds,
        coverGradient: episode.coverGradient,
      });
      window.dispatchEvent(new CustomEvent("2see-progress-update"));
    }, 2000);
    return () => clearInterval(id);
  }, [isActive, playing, progress, episode]);

  const handlePlay = () => {
    if (isActive) toggle();
    else play(episode);
  };

  const ease = [0.16, 1, 0.3, 1] as const;

  const leftMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease },
      };

  const rightMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay: 0.08, ease },
      };

  const Left = reduced ? "div" : motion.div;
  const Right = reduced ? "div" : motion.div;

  return (
    <section className="rail-section hero-stage hero-stage--landing relative overflow-hidden border-b border-rail">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="ambient-orb absolute -left-32 top-1/4 h-[26rem] w-[26rem] bg-brand/12" />
        <div className="ambient-orb absolute -right-24 top-1/3 h-56 w-56 bg-highlight/6" style={{ animationDelay: "-4s" }} />
      </div>

      <div className="page-shell hero-pad relative z-[1] grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <Left {...leftMotion} className="flex flex-col">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <p className="label">Season 1 · Now Streaming</p>
          </div>
          <h1 className="display mb-5 max-w-[13ch] text-text">{tagline}</h1>
          <p className="mb-8 max-w-md text-[1.0625rem] leading-relaxed text-text-secondary">
            {subtitle}
          </p>
          <div className="mb-8 flex flex-wrap gap-2.5">
            <Button size="lg" onClick={handlePlay}>
              <PlayIcon size={16} />
              {isContinuing ? "Resume" : "Play Latest"}
            </Button>
            <Button href="/episodes" variant="secondary" size="lg">
              Episodes
            </Button>
          </div>

          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
              Listen on
            </span>
            <PlatformLinks variant="hero" />
          </div>

          <dl className="flex gap-8 border-t border-border pt-6 sm:gap-10">
            {[
              { val: "6", label: "Episodes" },
              { val: "7", label: "Topics" },
              { val: "45m", label: "Avg." },
            ].map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-xl font-semibold tracking-tight text-text sm:text-2xl">
                  {s.val}
                </dt>
                <dd className="mt-0.5 text-[11px] text-text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Left>

        <Right {...rightMotion} className="card overflow-hidden shadow-[0_20px_60px_-20px_rgb(0_0_0/0.55)]">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="label !text-text-muted">
              {isContinuing ? "Continue" : "Now Playing"}
            </span>
            {isContinuing && (
              <span className="rounded-full bg-highlight-soft px-2 py-0.5 font-mono text-[10px] text-highlight">
                {Math.round(displayProgress)}%
              </span>
            )}
          </div>

          <EpisodeCover
            pattern={episode.coverPattern}
            accent={episode.accentColor}
            number={episode.number}
            className="aspect-[16/10]"
          >
            <div className="flex h-full flex-col justify-end p-5">
              <p className="mb-1 font-mono text-[11px] text-accent">
                EP {String(episode.number).padStart(2, "0")} · {getTopicLabel(episode.topics[0])}
              </p>
              <p className="mb-1 text-lg font-semibold leading-snug text-text">{episode.title}</p>
              <p className="mb-4 text-sm text-text-secondary">
                {episode.guest ? `with ${episode.guest}` : episode.hosts.join(" & ")}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePlay}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-bg shadow-[0_0_32px_-8px_rgb(255_193_7/0.65)] transition-transform duration-200 hover:scale-105 active:scale-95"
                  aria-label={playing && isActive ? "Pause" : "Play"}
                >
                  {playing && isActive ? <PauseIcon size={18} /> : <PlayIcon size={20} />}
                </button>
                <Waveform playing={playing && isActive} progress={displayProgress} bars={32} />
              </div>
            </div>
          </EpisodeCover>

          <div className="px-4 py-3.5">
            <div className="mb-1.5 h-0.5 overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-brand transition-all duration-300"
                style={{ width: `${displayProgress}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-accent">
              <span>{formatProgressTime(displayProgress, episode.durationSeconds)}</span>
              <span>{episode.duration}</span>
            </div>
            <Link
              href={`/episodes/${episode.slug}`}
              className="mt-2.5 inline-block text-xs text-text-muted no-underline transition-colors hover:text-brand"
            >
              Open episode →
            </Link>
          </div>
        </Right>
      </div>
    </section>
  );
}
