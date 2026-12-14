"use client";

import AboutUs from "@/_components/Home/AboutUs";
import Hero from "@/_components/Home/Hero";
import StudioHighlights from "@/_components/Home/StudioHighlights";
import Services from "@/_components/Home/Services";
import DecorationStudio from "@/_components/DekoConcept/DecorationStudio";

import Portfolio from "@/_components/Home/Portfolio";
import ParallaxVideo from "@/_components/Home/ParallaxVideo";
import PricingPlan from "@/_components/Home/PricingPlan";
import { getHomeData } from "@/helper/homeData";
import { getFaq } from "@/helper/sharedContent";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import ContactFaq from "@/_components/Contact/ContactFaq";

export default function Home() {
  console.log("hallo anna");
  const { t } = useSiteLanguage();
  const {
    aboutUsData,
    heroData,
    parallaxVideoData,
    portfolioData,
    pricingPlanData,
    highlights,
    servicesData,
  } = getHomeData(t);
  return (
    <div className="overflow-x-clip">
      <Hero slides={heroData.slides} />
      <DecorationStudio>
        <Services data={servicesData} />
        <StudioHighlights data={highlights} />
        <AboutUs data={aboutUsData} />
        <ContactFaq data={getFaq(t)} />
        <Portfolio data={portfolioData} />
        <ParallaxVideo data={parallaxVideoData} />
        <PricingPlan data={pricingPlanData} />
      </DecorationStudio>
    </div>
  );
}
