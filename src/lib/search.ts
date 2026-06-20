import { episodes } from "./data/episodes";
import { highlights } from "./data/highlights";
import { topics } from "./data/topics";
import type { SearchResult } from "./types";

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];
  const seen = new Set<string>();

  function add(result: SearchResult) {
    const key = `${result.type}-${result.id}`;
    if (seen.has(key)) return;
    seen.add(key);
    results.push(result);
  }

  for (const episode of episodes) {
    const match =
      episode.title.toLowerCase().includes(q) ||
      episode.description.toLowerCase().includes(q) ||
      episode.summary.toLowerCase().includes(q) ||
      episode.hosts.some((h) => h.toLowerCase().includes(q)) ||
      (episode.guest?.toLowerCase().includes(q) ?? false);

    if (match) {
      add({
        id: episode.slug,
        type: "episode",
        typeLabel: "Episode",
        title: episode.title,
        subtitle: `${episode.duration} · ${episode.publishedAt}`,
        href: `/episodes/${episode.slug}`,
      });
    }

    for (const moment of episode.keyMoments) {
      if (moment.title.toLowerCase().includes(q)) {
        add({
          id: `${episode.slug}-${moment.seconds}`,
          type: "idea",
          typeLabel: "Key Moment",
          title: moment.title,
          subtitle: `${episode.title} · ${moment.time}`,
          href: `/episodes/${episode.slug}?t=${moment.seconds}`,
        });
      }
    }
  }

  for (const topic of topics) {
    if (
      topic.label.toLowerCase().includes(q) ||
      topic.description.toLowerCase().includes(q)
    ) {
      add({
        id: topic.slug,
        type: "topic",
        typeLabel: "Topic",
        title: topic.label,
        subtitle: topic.description,
        href: `/topics/${topic.slug}`,
      });
    }
  }

  const guests = new Set<string>();
  for (const episode of episodes) {
    if (episode.guest && episode.guest.toLowerCase().includes(q)) {
      guests.add(episode.guest);
    }
  }
  for (const guest of guests) {
    const guestEpisodes = episodes.filter((e) => e.guest === guest);
    add({
      id: `guest-${guest}`,
      type: "guest",
      typeLabel: "Guest",
      title: guest,
      subtitle: `${guestEpisodes.length} episode${guestEpisodes.length > 1 ? "s" : ""}`,
      href: `/episodes/${guestEpisodes[0].slug}`,
    });
  }

  for (const highlight of highlights) {
    if (
      highlight.text.toLowerCase().includes(q) ||
      highlight.episodeTitle.toLowerCase().includes(q)
    ) {
      add({
        id: highlight.id,
        type: "highlight",
        typeLabel: "Highlight",
        title: highlight.text.slice(0, 80) + (highlight.text.length > 80 ? "…" : ""),
        subtitle: `${highlight.episodeTitle} · ${highlight.timestamp}`,
        href: `/episodes/${highlight.episodeSlug}?t=${highlight.seconds}`,
      });
    }
  }

  const typeOrder: SearchResult["type"][] = [
    "episode",
    "highlight",
    "idea",
    "topic",
    "guest",
  ];
  return results.sort(
    (a, b) => typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type),
  );
}

export function groupSearchResults(results: SearchResult[]) {
  const groups: Record<string, SearchResult[]> = {};
  for (const result of results) {
    if (!groups[result.typeLabel]) groups[result.typeLabel] = [];
    groups[result.typeLabel].push(result);
  }
  return groups;
}
