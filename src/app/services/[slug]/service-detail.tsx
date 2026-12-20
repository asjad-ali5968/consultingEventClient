"use client";

import Image from "next/image";
import Link from "next/link";
import { useLoaderGate } from "@/_components/LoaderGateProvider";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import { annaServicePhoto } from "@/helper/servicesData";
import type { ServiceSlug } from "./page";
import styles from "./service-detail.module.css";

type Copy = [english: string, german: string];
const services = {
  balloons: {
    name: ["Balloon styling", "Ballondesign"],
    headline: ["Make an entrance.", "Ein Auftritt, der bleibt."],
    description: ["Sculptural garlands and playful balloon installations bring colour and scale to entrances, photo backdrops and dessert tables.", "Skulpturale Girlanden und verspielte Balloninstallationen bringen Farbe an Eingänge, Fotokulissen und Desserttische."],
    photos: [34, 33, 32, 35, 39, 38, 37, 36],
    price: 185,
    tone: "bg-[#f4e7ed]",
  },
  "scented-candles": {
    name: ["Scented candles", "Duftkerzen"],
    headline: ["Set the mood.", "Licht für besondere Momente."],
    description: ["Give your tables a soft glow or send guests home with a fragrant keepsake. Choose a scent and a presentation that suit your celebration.", "Schenke deinen Tischen sanftes Licht oder deinen Gästen ein duftendes Andenken. Wähle einen Duft und eine Präsentation passend zu deinem Fest."],
    photos: [13, 16, 18, 24, 23],
    price: 14,
    tone: "bg-[#f4ebdc]",
  },
  cakes: {
    name: ["Cake design", "Tortendesign"],
    headline: ["Save room for cake.", "Ein Stück Feier."],
    description: ["From a single tier with delicate piping to a centrepiece that steals the table, choose a shape, finish and palette inspired by your occasion.", "Von einer kleinen Torte mit feinen Verzierungen bis zum Mittelpunkt der Festtafel. Wähle Form, Dekor und Farben passend zu deinem Anlass."],
    photos: [60, 61, 55, 54, 57, 58, 59, 46, 38],
    price: 95,
    tone: "bg-[#f7e9e2]",
  },
} satisfies Record<ServiceSlug, { name: Copy; headline: Copy; description: Copy; photos: number[]; price: number; tone: string }>;

export default function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const { t } = useSiteLanguage();
  const { contentVisible } = useLoaderGate();
  const { name, headline, description, photos, price, tone } = services[slug];
  const [cover, ...gallery] = photos;
  const title = t(...name);

  return (
    <div className="bg-[#fffaf7] px-5 pb-20 pt-28 text-[#2a2024] sm:px-8 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Link href="/services" className="mb-5 inline-flex min-h-11 items-center text-sm underline underline-offset-4">
          {t("← All services", "← Alle Leistungen")}
        </Link>
        <section className={`grid overflow-hidden rounded-[2rem] md:grid-cols-2 ${tone} ${contentVisible ? styles.heroReveal : ""}`}>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="text-sm uppercase tracking-[0.2em]">{title}</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{t(...headline)}</h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#55434a] sm:text-lg">{t(...description)}</p>
            <p className="mt-8 text-sm">{t("Sample pricing from", "Beispielpreis ab")} <strong className="ml-1 text-2xl">€{price}</strong>{slug === "scented-candles" && t(" per candle", " pro Kerze")}</p>
            <Link href="/contact" className="mt-5 inline-flex min-h-12 w-fit items-center rounded-full bg-[#35232d] px-6 text-sm font-medium text-white hover:bg-[#573a49]">
              {t("Request a quote", "Angebot anfragen")}
            </Link>
          </div>
          <div className="relative min-h-80 md:min-h-[560px]">
            <Image src={annaServicePhoto(cover)} alt={title} fill preload sizes="(max-width: 767px) 100vw, 576px" className="object-cover" />
          </div>
        </section>

        <section className={`mt-16 ${contentVisible ? styles.galleryReveal : ""}`} aria-labelledby="service-gallery">
          <h2 id="service-gallery" className="mb-6 font-serif text-4xl">{t("Gallery", "Galerie")}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {gallery.map((photo, index) => (
              <article key={photo} className="overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[4/5]">
                  <Image src={annaServicePhoto(photo)} alt={`${title} · ${t("Photo", "Foto")} ${index + 2}`} fill sizes="(max-width: 1023px) 50vw, 384px" className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-1 text-sm text-[#55434a]">
                    {t("From", "ab")} €{price}{slug === "scented-candles" && t(" per candle", " pro Kerze")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
