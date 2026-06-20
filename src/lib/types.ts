export type TopicSlug =
  | "ai"
  | "startups"
  | "economics"
  | "product"
  | "science"
  | "future"
  | "psychology";

export type CoverPattern =
  | "orbit"
  | "waves"
  | "mesh"
  | "pulse"
  | "grid"
  | "flow";

export type Topic = {
  slug: TopicSlug;
  label: string;
  description: string;
  summary: string;
  accentColor: string;
};

export type KeyMoment = {
  time: string;
  seconds: number;
  title: string;
};

export type EpisodeQuote = {
  text: string;
  speaker?: string;
};

export type Episode = {
  slug: string;
  number: number;
  title: string;
  description: string;
  summary: string;
  duration: string;
  durationSeconds: number;
  publishedAt: string;
  topics: TopicSlug[];
  hosts: string[];
  guest?: string;
  featured?: boolean;
  isLatest?: boolean;
  coverGradient: string;
  coverPattern: CoverPattern;
  accentColor: string;
  keyMoments: KeyMoment[];
  quotes: EpisodeQuote[];
  transcript?: string;
  relatedSlugs?: string[];
};

export type Highlight = {
  id: string;
  text: string;
  episodeSlug: string;
  episodeTitle: string;
  timestamp: string;
  seconds: number;
  speaker?: string;
};

export type ListeningProgress = {
  slug: string;
  title: string;
  progress: number;
  durationSeconds: number;
  coverGradient: string;
  updatedAt: number;
};

export type SearchResult = {
  id: string;
  type: "episode" | "topic" | "guest" | "idea" | "highlight";
  typeLabel: string;
  title: string;
  subtitle?: string;
  href: string;
};

export type Founder = {
  name: string;
  role: string;
  bio: string;
  education: string;
  focus: string;
  extendedBio: string;
  highlights: string[];
};

export type SiteMeta = {
  name: string;
  tagline: string;
  description: string;
};
