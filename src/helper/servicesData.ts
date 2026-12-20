import type { Translate } from "@/_components/SiteLanguage";
import type { ServicesData } from "@/types/home";

export const annaServicePhoto = (number: number) =>
  `https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/${number}.jpg`;

export function getServices(t: Translate): ServicesData {
  return {
    eyebrow: t("The experience", "Das Erlebnis"),
    heading: { title: t("Explore our", "Unsere"), scriptWord: t("services", "Leistungen") },
    description: t("Discover balloon installations, party backdrops and personalised details for your celebration.",
      "Entdecke Balloninstallationen, Fotokulissen und persönliche Details für dein Fest."),
    items: [
      { title: t("Balloon", "Ballon"), accent: t("styling", "design"), href: "/services/balloons", image: annaServicePhoto(34), price: t("From €185", "ab 185 €") },
      { title: t("Birthday", "Geburtstags"), accent: t("decoration", "dekoration"), image: annaServicePhoto(50), price: t("Price on request", "Preis auf Anfrage") },
      { title: t("Wedding", "Hochzeits"), accent: t("decoration", "dekoration"), image: annaServicePhoto(10), price: t("Price on request", "Preis auf Anfrage") },
      { title: t("Christmas", "Weihnachts"), accent: t("decoration", "dekoration"), image: annaServicePhoto(6), price: t("Price on request", "Preis auf Anfrage") },
      { title: t("Cake", "Torten"), accent: t("design", "design"), href: "/services/cakes", image: annaServicePhoto(60), price: t("From €95", "ab 95 €") },
      { title: t("Scented", "Duft"), accent: t("candles", "kerzen"), href: "/services/scented-candles", image: annaServicePhoto(13), price: t("From €14", "ab 14 €") },
      { title: t("Baby", "Baby"), accent: t("shower", "shower"), image: annaServicePhoto(21), price: t("Price on request", "Preis auf Anfrage") },
    ],
    itemCtaLabel: t("Explore more →", "Mehr entdecken →"),
  };
}
