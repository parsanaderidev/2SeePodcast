export { episodes, getEpisode, getLatestEpisode, getFeaturedEpisode, getEpisodesByTopic, getRelatedEpisodes, getEpisodeCatalogStats } from "./episodes";
export { topics, getTopic, getTopicLabel, getTopicStats, getRelatedTopics, getFeaturedTopicSlugs, getTotalTopicCoverage } from "./topics";
export { highlights, getHighlightsByEpisode } from "./highlights";
export { siteMeta, siteHeroSubtitle, podcastHosts, siteCreator, founders, aboutMission, aboutStory, aboutPullQuote, aboutStats, aboutProcess, aboutAudience, pressQuotes, platforms, valuePillars } from "./site";

export const navLinks = [
  { href: "/episodes", label: "Episodes" },
  { href: "/topics", label: "Topics" },
  { href: "/highlights", label: "Highlights" },
  { href: "/about", label: "About" },
];
