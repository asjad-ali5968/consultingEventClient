"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PortfolioHero from "@/_components/Home/PortfolioHero";
import ContactDetails from "@/_components/Contact/ContactDetails";
import ContactMap from "@/_components/Contact/ContactMap";
import ContactFaq from "@/_components/Contact/ContactFaq";
import PortfolioClients from "@/_components/Home/PortfolioClients";
import PortfolioNewsletter from "@/_components/Home/PortfolioNewsletter";
import { getContactPage } from "@/helper/contactData";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import type { ContactDetailsData } from "@/types/contact";

function ContactWithDesign({ data }: { data: ContactDetailsData }) {
  const params = useSearchParams();
  return <ContactDetails data={data} subject={params.get("subject")?.slice(0, 160)}
    message={params.get("message")?.slice(0, 1200)} />;
}

export default function ContactPage() {
  const { t } = useSiteLanguage();
  const { clients, contactDetailsData, contactFaqData, contactMapData, heroSlides, newsletter } = getContactPage(t);
  return (
    <>
      <PortfolioHero slides={heroSlides} />
      <Suspense fallback={<ContactDetails data={contactDetailsData} />}>
        <ContactWithDesign data={contactDetailsData} />
      </Suspense>
      <ContactMap data={contactMapData} />
      <ContactFaq data={contactFaqData} />
      <PortfolioNewsletter data={newsletter} />
      <PortfolioClients data={clients} />
    </>
  );
}
