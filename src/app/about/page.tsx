"use client";

import WeddingTeam from "@/_components/About/WeddingTeam";

import PortfolioHero from "@/_components/Home/PortfolioHero";
import ContactFaq from "@/_components/Contact/ContactFaq";
import PortfolioClients from "@/_components/Home/PortfolioClients";
import PortfolioNewsletter from "@/_components/Home/PortfolioNewsletter";
import AboutUs from "@/_components/Home/AboutUs";
import StudioHighlights from "@/_components/Home/StudioHighlights";
import { getAboutPage, getAboutUs } from "@/helper/aboutData";
import { getStudioHighlights } from "@/helper/sharedContent";
import { useSiteLanguage } from "@/_components/SiteLanguage";

export default function AboutPage() {
  const { t } = useSiteLanguage();
  const { contactFaqData, heroSlides, portfolioClientsData, portfolioNewsletterData, weddingTeamData } = getAboutPage(t);
  return (
    <>
      <PortfolioHero slides={heroSlides} />
      <AboutUs data={getAboutUs(t)} />
      <WeddingTeam data={weddingTeamData} />
      <StudioHighlights data={getStudioHighlights(t)} />
      <ContactFaq data={contactFaqData} />
      <PortfolioNewsletter data={portfolioNewsletterData} />
      <PortfolioClients data={portfolioClientsData} />
    </>
  );
}
