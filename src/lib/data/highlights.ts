import type { Highlight } from "../types";

export const highlights: Highlight[] = [
  {
    id: "h1",
    text: "The agent era isn't about smarter models — it's about smarter workflows.",
    episodeSlug: "the-future-of-ai-agents",
    episodeTitle: "The Future of AI Agents",
    timestamp: "14:30",
    seconds: 870,
    speaker: "Dr. Sarah Chen",
  },
  {
    id: "h2",
    text: "Your moat isn't the model. It's the workflow, the data loop, and the trust.",
    episodeSlug: "building-in-the-ai-era",
    episodeTitle: "Building in the AI Era",
    timestamp: "05:20",
    seconds: 320,
  },
  {
    id: "h3",
    text: "Every product is competing for the same 24 hours.",
    episodeSlug: "economics-of-attention",
    episodeTitle: "The Economics of Attention",
    timestamp: "03:45",
    seconds: 225,
    speaker: "Prof. James Liu",
  },
  {
    id: "h4",
    text: "AI won't replace you. Someone using AI might.",
    episodeSlug: "the-future-of-work",
    episodeTitle: "The Future of Work",
    timestamp: "11:20",
    seconds: 680,
    speaker: "Dr. Elena Vasquez",
  },
  {
    id: "h5",
    text: "Fall in love with the problem, not your first solution.",
    episodeSlug: "why-startups-fail-at-product",
    episodeTitle: "Why Startups Fail at Product",
    timestamp: "08:00",
    seconds: 480,
  },
  {
    id: "h6",
    text: "Good decisions come from good processes, not good vibes.",
    episodeSlug: "science-of-decision-making",
    episodeTitle: "The Science of Decision Making",
    timestamp: "29:15",
    seconds: 1755,
  },
  {
    id: "h7",
    text: "If your product can't explain what the agent did, users won't trust it.",
    episodeSlug: "the-future-of-ai-agents",
    episodeTitle: "The Future of AI Agents",
    timestamp: "28:45",
    seconds: 1725,
    speaker: "Mehrzad",
  },
  {
    id: "h8",
    text: "System 1 thinks fast. System 2 thinks slow. Know which one is driving.",
    episodeSlug: "science-of-decision-making",
    episodeTitle: "The Science of Decision Making",
    timestamp: "06:50",
    seconds: 410,
  },
];

export function getHighlightsByEpisode(slug: string) {
  return highlights.filter((h) => h.episodeSlug === slug);
}
