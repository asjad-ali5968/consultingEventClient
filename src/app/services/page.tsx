"use client";

import PortfolioHero from "@/_components/Home/PortfolioHero";
import StudioHighlights from "@/_components/Home/StudioHighlights";
import Services from "@/_components/Home/Services";
import PortfolioNewsletter from "@/_components/Home/PortfolioNewsletter";
import PortfolioClients from "@/_components/Home/PortfolioClients";
import ContactFaq from "@/_components/Contact/ContactFaq";
import { getServicesPage } from "@/helper/servicesData";
import { getStudioHighlights } from "@/helper/sharedContent";
import { useSiteLanguage } from "@/_components/SiteLanguage";

export default function ServicesPage() {
  const { t } = useSiteLanguage();
  const { clients, contactFaqData, heroSlides, newsletter, servicesData } = getServicesPage(t);
  return (
    <>
      <PortfolioHero slides={heroSlides} />
      <Services data={servicesData} servicesPage />
      <StudioHighlights data={getStudioHighlights(t)} />
      <ContactFaq data={contactFaqData} />
      <PortfolioNewsletter data={newsletter} />
      <PortfolioClients data={clients} />
    </>
  );
}
