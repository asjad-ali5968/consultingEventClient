import type { HeroSlide } from "@/types/home";
import type {
  PortfolioClientsData,
  PortfolioNewsletterData,
} from "@/types/sharedSections";

export type PortfolioCategory =
  | "all"
  | "balloons"
  | "weddings"
  | "baby"
  | "christmas"
  | "favors";

export type PortfolioPhoto = {
  src: string;
  alt: string;
  category: Exclude<PortfolioCategory, "all">;
  width: number;
  height: number;
};

export type PortfolioMasonryCategory = {
  label: string;
  value: PortfolioCategory;
};

export type PortfolioMasonryData = {
  categories: PortfolioMasonryCategory[];
  photos: PortfolioPhoto[];
};

export type PortfolioPageData = {
  heroSlides: HeroSlide[];
  masonry: PortfolioMasonryData;
  newsletter: PortfolioNewsletterData;
  clients: PortfolioClientsData;
};

