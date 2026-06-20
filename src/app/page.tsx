import { ContinueListening } from "@/components/ContinueListening";
import { EpisodeExplorer } from "@/components/home/EpisodeExplorer";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { FoundersStrip } from "@/components/home/FoundersStrip";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsBento } from "@/components/home/HighlightsBento";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";
import { ValueSection } from "@/components/home/ValueSection";
import { RailSection } from "@/components/layout/RailSection";
import {
  aboutMission,
  episodes,
  founders,
  getFeaturedEpisode,
  getLatestEpisode,
  highlights,
  siteMeta,
  siteHeroSubtitle,
  topics,
} from "@/lib/data";

export default function HomePage() {
  const latest = getLatestEpisode();
  const featured = getFeaturedEpisode();

  return (
    <>
      <HeroSection
        episode={latest}
        tagline={siteMeta.tagline}
        subtitle={siteHeroSubtitle}
      />

      <ContinueListening />

      <ValueSection />

      <RailSection>
        <FeaturedSection episode={featured} />
      </RailSection>

      <RailSection variant="elevated" pad={false}>
        <div className="page-shell section-pad-sm">
          <EpisodeExplorer episodes={episodes} topics={topics} />
        </div>
      </RailSection>

      <RailSection>
        <HighlightsBento highlights={highlights} />
      </RailSection>

      <RailSection variant="elevated">
        <FoundersStrip founders={founders} mission={aboutMission} />
      </RailSection>

      <RailSection>
        <NewsletterCTA />
      </RailSection>
    </>
  );
}
