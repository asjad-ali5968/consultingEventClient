import type { ContactFaqData } from "@/types/about";
import type {
  PortfolioClientsData,
  PortfolioNewsletterData,
} from "@/types/sharedSections";

export type ContactDetailsInfoItem = {
  label: string;
  value: string;
};

export type ContactDetailsData = {
  left: {
    items: {
      instagram: ContactDetailsInfoItem;
      address: { label: string; lines: string[] };
    };
  };
  right: {
    description: string;
  };
};

export type ContactMapData = {
  iframeTitle: string;
  src: string;
  loading: "eager" | "lazy";
};

export type ContactPageData = {
  heroImage: string;
  contactDetailsData: ContactDetailsData;
  contactMapData: ContactMapData;
  contactFaqData: ContactFaqData;
  newsletter: PortfolioNewsletterData;
  clients: PortfolioClientsData;
};

