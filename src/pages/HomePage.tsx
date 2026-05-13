import { HeroSection } from "../components/sections/HeroSection";
import { TrustStatsSection } from "../components/sections/TrustStatsSection";
import { HomeExploreSection } from "../components/sections/HomeExploreSection";
import { FinalCtaSection } from "../components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStatsSection />
      <HomeExploreSection />
      <FinalCtaSection />
    </>
  );
}
