import type { SiteMeta, Founder } from "../types";

export const siteMeta: SiteMeta = {
  name: "2See",
  tagline: "Curiosity, humor, and deep thinking.",
  description:
    "Welcome to 2See, where two Iranian scholars explore the world through curiosity, humor, and deep thinking. Hosted by Mehrzad Sajjadi and Saleh Dadkhahipour, unpacking ideas from Stanford and Harvard across policy, technology, science, economics, leadership, and global affairs.",
};

export const siteHeroSubtitle =
  "Each week, Mehrzad Sajjadi and Saleh Dadkhahipour unpack ideas from Stanford and Harvard — policy, technology, science, economics, leadership, and global affairs — while reflecting on Iran, culture, and the events shaping our world.";

export const podcastHosts = ["Mehrzad", "Saleh"] as const;

export const siteCreator = {
  name: "Parsa Naderi",
  href: "https://parsanaderi-dev.vercel.app",
};

export const founders: Founder[] = [
  {
    name: "Mehrzad Sajjadi",
    role: "Co-host",
    education: "MBA, Stanford GSB · Biotechnology, Harvard",
    focus: "Policy · Technology · Science · Leadership",
    bio: "Explores how rigorous thinking from the classroom connects to real life — with curiosity, humor, and clarity.",
    extendedBio:
      "Mehrzad brings together Stanford GSB and Harvard training to unpack complex ideas in policy, technology, science, and leadership. His goal is simple: make sophisticated thinking understandable without losing depth.",
    highlights: [
      "MBA, Stanford Graduate School of Business",
      "Biotechnology studies at Harvard",
      "Connects academic frameworks to everyday decisions",
    ],
  },
  {
    name: "Saleh Dadkhahipour",
    role: "Co-host",
    education: "MBA, Stanford GSB · MPA, Harvard Kennedy School",
    focus: "Economics · Global Affairs · Public Policy",
    bio: "Turns ideas from economics, policy, and global affairs into conversations you can actually use.",
    extendedBio:
      "Saleh combines Stanford and Harvard Kennedy School perspectives to explore economics, leadership, and world events — including Iran, culture, and the forces shaping our moment.",
    highlights: [
      "MBA, Stanford Graduate School of Business",
      "MPA, Harvard Kennedy School",
      "Makes global affairs and policy feel human and accessible",
    ],
  },
];

export const aboutStory = [
  "Welcome to 2See — where two Iranian scholars explore the world through curiosity, humor, and deep thinking.",
  "Hosted by Mehrzad Sajjadi and Saleh Dadkhahipour, the podcast brings together two academic paths and one shared love of learning. Each week, we unpack ideas from Stanford and Harvard across policy, technology, science, economics, leadership, and global affairs.",
  "We also reflect on Iran, culture, and major world events. Our goal is to make complex ideas understandable and connect classroom thinking to real life.",
];

export const aboutPullQuote =
  "Our goal is to make complex ideas understandable — and connect classroom thinking to real life.";

export const aboutStats = [
  { label: "Episodes", value: "6+" },
  { label: "Topic areas", value: "7" },
  { label: "Avg. runtime", value: "48 min" },
  { label: "Format", value: "Weekly" },
];

export const aboutProcess = [
  {
    step: "01",
    title: "Pick a question worth an hour",
    description:
      "We start with ideas from policy, technology, science, economics, leadership, or global affairs — and ask what they mean in the real world.",
  },
  {
    step: "02",
    title: "Think out loud together",
    description:
      "Two academic paths, one conversation. Curiosity and humor keep it human; rigor keeps it useful.",
  },
  {
    step: "03",
    title: "Connect classroom to life",
    description:
      "We structure each episode so Stanford and Harvard thinking lands clearly — frameworks you can carry beyond the listen.",
  },
  {
    step: "04",
    title: "Reflect on the world we share",
    description:
      "From Iran and culture to major world events, we situate big ideas in the context that actually shapes how we live.",
  },
];

export const aboutAudience =
  "Anyone who loves learning — students, professionals, and curious listeners who want complex ideas explained clearly, without losing depth or humor.";

export const aboutMission =
  "2See is where two Iranian scholars explore the world through curiosity, humor, and deep thinking — making complex ideas understandable and connecting classroom thinking to real life.";

export const pressQuotes = [
  {
    quote: "Finally — Stanford and Harvard thinking that feels like a conversation, not a lecture.",
    source: "Early listener",
  },
  {
    quote: "Smart, funny, and genuinely useful. I leave every episode with a new lens.",
    source: "Listener",
  },
];

export const valuePillars = [
  {
    title: "Curiosity & humor",
    description:
      "Deep thinking doesn't have to feel heavy. We explore serious ideas with warmth, wit, and genuine curiosity.",
  },
  {
    title: "Stanford × Harvard",
    description:
      "Two academic paths — policy, technology, science, economics, leadership, and global affairs — in one shared conversation.",
  },
  {
    title: "Ideas you can use",
    description:
      "Our goal is to make complex ideas understandable and connect classroom thinking to real life.",
  },
];

export const platforms = [
  { name: "Spotify", href: "https://open.spotify.com", icon: "spotify" },
  { name: "Apple Podcasts", href: "https://podcasts.apple.com", icon: "apple" },
  { name: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { name: "RSS Feed", href: "/rss", icon: "rss" },
];
