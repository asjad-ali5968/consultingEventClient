"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import ContactDetails from "@/_components/Contact/ContactDetails";
import ContactMap from "@/_components/Contact/ContactMap";
import ContactFaq from "@/_components/Contact/ContactFaq";
import PortfolioClients from "@/_components/Home/PortfolioClients";
import PortfolioNewsletter from "@/_components/Home/PortfolioNewsletter";
import { getContactPage } from "@/helper/contactData";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import type { ContactDetailsData } from "@/types/contact";
import styles from "./contact.module.css";

function ContactWithDesign({ data }: { data: ContactDetailsData }) {
  const params = useSearchParams();
  return <ContactDetails data={data} subject={params.get("subject")?.slice(0, 160)}
    message={params.get("message")?.slice(0, 1200)} />;
}

export default function ContactPage() {
  const { t } = useSiteLanguage();
  const { clients, contactDetailsData, contactFaqData, contactMapData, heroImage, newsletter } = getContactPage(t);
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="contact-title">
        <Image src={heroImage} alt="" fill preload sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroContent}>
          <p className={styles.kicker}>{t("Anna Events / Contact", "Anna Events / Kontakt")}</p>
          <h1 id="contact-title">
            {t("Let’s talk about", "Erzähl Anna von")}
            <em>{t("your celebration.", "deinem Fest.")}</em>
          </h1>
          <a className={styles.heroLink} href="#contact-form">
            {t("Start an enquiry", "Anfrage starten")} <ArrowDown aria-hidden="true" size={17} />
          </a>
        </div>
      </section>
      <Suspense fallback={<ContactDetails data={contactDetailsData} />}>
        <ContactWithDesign data={contactDetailsData} />
      </Suspense>
      <ContactMap data={contactMapData} />
      <ContactFaq data={contactFaqData} />
      <PortfolioNewsletter data={newsletter} />
      <PortfolioClients data={clients} />
    </div>
  );
}
