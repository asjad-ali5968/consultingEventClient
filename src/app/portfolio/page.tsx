"use client";

import PortfolioHero from "@/_components/Home/PortfolioHero";
import PortfolioMasonry from "@/_components/Home/PortfolioMasonry";
import PortfolioNewsletter from "@/_components/Home/PortfolioNewsletter";
import StudioHighlights from "@/_components/Home/StudioHighlights";
import { getPortfolioPage } from "@/helper/portfolioData";
import { getStudioHighlights } from "@/helper/sharedContent";
import { useSiteLanguage } from "@/_components/SiteLanguage";

export default function PortfolioPage() {
  const { t } = useSiteLanguage();
  const { heroSlides, masonry, newsletter } = getPortfolioPage(t);
  return (
    <>
      <PortfolioHero slides={heroSlides} />
      <PortfolioMasonry data={masonry} />
      {/* <StudioHighlights data={getStudioHighlights(t)} />
      <PortfolioNewsletter data={newsletter} /> */}
    </>
  );
}
