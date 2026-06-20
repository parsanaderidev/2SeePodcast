import type { Episode } from "../types";
import { podcastHosts } from "./site";

const hosts = [...podcastHosts];

export const episodes: Episode[] = [
  {
    slug: "the-future-of-ai-agents",
    number: 6,
    title: "The Future of AI Agents",
    description:
      "How autonomous agents will reshape software, work, and decision-making in the next decade.",
    summary:
      "We unpack the shift from chatbots to agents that act — what breaks, what works, and why timing matters more than hype.",
    duration: "52 min",
    durationSeconds: 3120,
    publishedAt: "Mar 12, 2026",
    topics: ["ai", "future", "product"],
    hosts,
    guest: "Dr. Sarah Chen",
    featured: true,
    isLatest: true,
    coverGradient: "from-[#1a1400] via-[#3d3200] to-[#ffc107]/40",
    coverPattern: "orbit",
    accentColor: "#ffc107",
    keyMoments: [
      { time: "02:14", seconds: 134, title: "Why agents are not just better chatbots" },
      { time: "14:30", seconds: 870, title: "The trust layer problem" },
      { time: "28:45", seconds: 1725, title: "What startups should build first" },
      { time: "41:10", seconds: 2470, title: "Predictions for 2027" },
    ],
    quotes: [
      { text: "The agent era isn't about smarter models — it's about smarter workflows.", speaker: "Dr. Sarah Chen" },
      { text: "If your product can't explain what the agent did, users won't trust it.", speaker: "Mehrzad" },
    ],
    relatedSlugs: ["building-in-the-ai-era", "why-startups-fail-at-product"],
    transcript: "Intro music fades...\n\nMehrzad: Welcome to 2See. Today we're talking about AI agents...\n\n[Full transcript would appear here]",
  },
  {
    slug: "building-in-the-ai-era",
    number: 5,
    title: "Building in the AI Era",
    description: "Lessons from founders shipping AI-native products — speed, moats, and what actually matters.",
    summary: "A practical conversation on building when the ground shifts every quarter.",
    duration: "47 min",
    durationSeconds: 2820,
    publishedAt: "Feb 28, 2026",
    topics: ["ai", "startups", "product"],
    hosts,
    coverGradient: "from-[#0a0a1a] via-[#1a1040] to-[#6b3fa0]/50",
    coverPattern: "mesh",
    accentColor: "#a78bfa",
    keyMoments: [
      { time: "05:20", seconds: 320, title: "Moats in the age of commoditized AI" },
      { time: "19:00", seconds: 1140, title: "Speed vs. quality tradeoffs" },
      { time: "35:40", seconds: 2140, title: "When to build vs. buy" },
    ],
    quotes: [{ text: "Your moat isn't the model. It's the workflow, the data loop, and the trust." }],
    relatedSlugs: ["the-future-of-ai-agents", "economics-of-attention"],
  },
  {
    slug: "economics-of-attention",
    number: 4,
    title: "The Economics of Attention",
    description: "Why attention is the scarcest resource — and what it means for products, media, and society.",
    summary: "From Herbert Simon to TikTok — a clear-eyed look at attention markets.",
    duration: "44 min",
    durationSeconds: 2640,
    publishedAt: "Feb 14, 2026",
    topics: ["economics", "product", "future"],
    hosts,
    guest: "Prof. James Liu",
    coverGradient: "from-[#001018] via-[#0a2840] to-[#38bdf8]/30",
    coverPattern: "waves",
    accentColor: "#38bdf8",
    keyMoments: [
      { time: "03:45", seconds: 225, title: "Attention as a zero-sum game" },
      { time: "22:15", seconds: 1335, title: "Platform incentives explained" },
    ],
    quotes: [{ text: "Every product is competing for the same 24 hours.", speaker: "Prof. James Liu" }],
    relatedSlugs: ["the-future-of-work", "building-in-the-ai-era"],
  },
  {
    slug: "why-startups-fail-at-product",
    number: 3,
    title: "Why Startups Fail at Product",
    description: "The most common product mistakes — and how to avoid building what nobody wants.",
    summary: "Honest post-mortems from founders who learned the hard way.",
    duration: "39 min",
    durationSeconds: 2340,
    publishedAt: "Jan 30, 2026",
    topics: ["startups", "product"],
    hosts,
    coverGradient: "from-[#1a0008] via-[#3d0a18] to-[#f43f5e]/35",
    coverPattern: "pulse",
    accentColor: "#f43f5e",
    keyMoments: [
      { time: "08:00", seconds: 480, title: "Building for yourself vs. users" },
      { time: "25:30", seconds: 1530, title: "The premature scale trap" },
    ],
    quotes: [{ text: "Fall in love with the problem, not your first solution." }],
    relatedSlugs: ["building-in-the-ai-era"],
  },
  {
    slug: "the-future-of-work",
    number: 2,
    title: "The Future of Work",
    description: "Remote, AI, and the end of jobs as we know them — what's actually changing?",
    summary: "Separating signal from noise in the great work transformation debate.",
    duration: "51 min",
    durationSeconds: 3060,
    publishedAt: "Jan 15, 2026",
    topics: ["future", "ai", "economics"],
    hosts,
    guest: "Dr. Elena Vasquez",
    coverGradient: "from-[#001a14] via-[#0a3028] to-[#34d399]/30",
    coverPattern: "flow",
    accentColor: "#34d399",
    keyMoments: [
      { time: "11:20", seconds: 680, title: "Jobs vs. tasks framework" },
      { time: "33:00", seconds: 1980, title: "Skills that compound" },
    ],
    quotes: [{ text: "AI won't replace you. Someone using AI might.", speaker: "Dr. Elena Vasquez" }],
    relatedSlugs: ["the-future-of-ai-agents", "economics-of-attention"],
  },
  {
    slug: "science-of-decision-making",
    number: 1,
    title: "The Science of Decision Making",
    description: "Cognitive biases, mental models, and how to think clearly under uncertainty.",
    summary: "Tools from behavioral science for better judgment — in life and in startups.",
    duration: "46 min",
    durationSeconds: 2760,
    publishedAt: "Dec 20, 2025",
    topics: ["science", "economics", "product", "psychology"],
    hosts,
    coverGradient: "from-[#0a1a00] via-[#1a3010] to-[#ff9800]/25",
    coverPattern: "grid",
    accentColor: "#ff9800",
    keyMoments: [
      { time: "06:50", seconds: 410, title: "System 1 vs System 2 in practice" },
      { time: "29:15", seconds: 1755, title: "Pre-mortems and decision journals" },
    ],
    quotes: [{ text: "Good decisions come from good processes, not good vibes." }],
    relatedSlugs: ["why-startups-fail-at-product"],
  },
];

export function getEpisode(slug: string) {
  return episodes.find((e) => e.slug === slug);
}

export function getLatestEpisode() {
  return episodes.find((e) => e.isLatest) ?? episodes[0];
}

export function getFeaturedEpisode() {
  return episodes.find((e) => e.featured) ?? episodes[0];
}

export function getEpisodesByTopic(topicSlug: string) {
  return episodes.filter((e) => e.topics.includes(topicSlug as Episode["topics"][number]));
}

export function getRelatedEpisodes(slugs: string[] = []) {
  return slugs.map((slug) => getEpisode(slug)).filter((e): e is Episode => Boolean(e));
}

export function getEpisodeCatalogStats() {
  const totalMinutes = Math.round(
    episodes.reduce((sum, episode) => sum + episode.durationSeconds, 0) / 60,
  );

  return {
    count: episodes.length,
    totalMinutes,
    avgMinutes: Math.round(totalMinutes / episodes.length),
    season: 1,
    hostsLabel: podcastHosts.join(" & "),
    guestCount: episodes.filter((episode) => episode.guest).length,
  };
}
