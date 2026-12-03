import type { ContactFaqData } from "@/types/about";
import type { HeroSlide, ServicesData } from "@/types/home";
import type {
  PortfolioClientsData,
  PortfolioNewsletterData,
} from "@/types/sharedSections";

export type ServicesPageData = {
  heroSlides: HeroSlide[];
  servicesData: ServicesData;
  contactFaqData: ContactFaqData;
  newsletter: PortfolioNewsletterData;
  clients: PortfolioClientsData;
};

