import type { ListeningProgress } from "./types";

const STORAGE_KEY = "2see-listening-progress";

export function getListeningHistory(): ListeningProgress[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ListeningProgress[];
    return parsed.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

export function getEpisodeProgress(slug: string): number {
  const item = getListeningHistory().find((h) => h.slug === slug);
  return item?.progress ?? 0;
}

export function saveListeningProgress(entry: Omit<ListeningProgress, "updatedAt">) {
  if (typeof window === "undefined") return;
  const history = getListeningHistory().filter((h) => h.slug !== entry.slug);
  const updated: ListeningProgress = { ...entry, updatedAt: Date.now() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([updated, ...history].slice(0, 8)));
  window.dispatchEvent(new CustomEvent("2see-progress-update"));
}

export function formatProgressTime(progressPercent: number, totalSeconds: number) {
  const seconds = Math.floor((progressPercent / 100) * totalSeconds);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
