import type { Topic, TopicSlug } from "../types";
import { episodes, getEpisodesByTopic } from "./episodes";

export const topics: Topic[] = [
  {
    slug: "ai",
    label: "AI",
    description: "Models, agents, and the shifting landscape of intelligence.",
    summary:
      "From foundation models to autonomous agents — how intelligence is built, deployed, and trusted in products people actually use.",
    accentColor: "#ffc107",
  },
  {
    slug: "startups",
    label: "Startups",
    description: "Building, scaling, and surviving the startup journey.",
    summary:
      "Founder decisions, product-market fit, and the unglamorous work of turning ideas into companies that last.",
    accentColor: "#ff9800",
  },
  {
    slug: "economics",
    label: "Economics",
    description: "Markets, incentives, and how the world allocates value.",
    summary:
      "Incentives, attention markets, and the systems that decide who wins — explained without the textbook dryness.",
    accentColor: "#38bdf8",
  },
  {
    slug: "product",
    label: "Product",
    description: "Design, growth, and what users actually want.",
    summary:
      "How great products get built — discovery, design, distribution, and the gap between what teams ship and what users need.",
    accentColor: "#a78bfa",
  },
  {
    slug: "science",
    label: "Science",
    description: "Research, discovery, and how we know what we know.",
    summary:
      "Research culture, uncertainty, and decision-making under incomplete information — from lab bench to boardroom.",
    accentColor: "#34d399",
  },
  {
    slug: "future",
    label: "Future",
    description: "Work, society, and where technology is taking us.",
    summary:
      "Where work, society, and technology converge — long-horizon thinking for people building what comes next.",
    accentColor: "#f472b6",
  },
  {
    slug: "psychology",
    label: "Psychology",
    description: "Behavior, cognition, and why we do what we do.",
    summary:
      "Behavior, bias, and cognition — why humans decide the way they do, and what that means for builders and leaders.",
    accentColor: "#fb923c",
  },
];

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}

export function getTopicLabel(slug: string) {
  return topics.find((t) => t.slug === slug)?.label ?? slug;
}

export function getTopicStats(slug: TopicSlug) {
  const topicEpisodes = getEpisodesByTopic(slug);
  const sorted = [...topicEpisodes].sort((a, b) => b.number - a.number);
  const totalMinutes = topicEpisodes.reduce(
    (sum, ep) => sum + Math.round(ep.durationSeconds / 60),
    0,
  );

  return {
    count: topicEpisodes.length,
    totalMinutes,
    latest: sorted[0],
  };
}

export function getRelatedTopics(slug: TopicSlug, limit = 4) {
  const topicEpisodes = getEpisodesByTopic(slug);
  const counts = new Map<TopicSlug, number>();

  for (const episode of topicEpisodes) {
    for (const topic of episode.topics) {
      if (topic !== slug) {
        counts.set(topic, (counts.get(topic) ?? 0) + 1);
      }
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([relatedSlug]) => getTopic(relatedSlug))
    .filter((topic): topic is Topic => Boolean(topic));
}

export function getFeaturedTopicSlugs() {
  return topics
    .map((topic) => ({ topic, count: getEpisodesByTopic(topic.slug).length }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map(({ topic }) => topic.slug);
}

export function getTotalTopicCoverage() {
  return episodes.reduce((sum, episode) => sum + episode.topics.length, 0);
}
