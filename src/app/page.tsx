import AboutUs from "@/_components/Home/AboutUs";
import Hero from "@/_components/Home/Hero";
import Reviews from "@/_components/Home/Reviews";
import Services from "@/_components/Home/Services";
import DecorationStudio from "@/_components/DekoConcept/DecorationStudio";

import Portfolio from "@/_components/Home/Portfolio";
import ParallaxVideo from "@/_components/Home/ParallaxVideo";
import PricingPlan from "@/_components/Home/PricingPlan";
import {
  aboutUsData,
  heroData,
  parallaxVideoData,
  portfolioData,
  pricingPlanData,
  reviewsData,
  servicesData,
} from "@/helper/homeData";

import { contactFaqData } from "@/helper/aboutData";
import ContactFaq from "@/_components/Contact/ContactFaq";
export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Hero slides={heroData.slides} />
      <DecorationStudio>
        <Services data={servicesData} />
        <Reviews data={reviewsData} />
        <AboutUs data={aboutUsData} />
        <ContactFaq data={contactFaqData} />
        <Portfolio data={portfolioData} />
        <ParallaxVideo data={parallaxVideoData} />
        <PricingPlan data={pricingPlanData} />
      </DecorationStudio>
      {/* <PortfolioClients data={portfolioClientsData} /> */}
    </div>
  );
}
