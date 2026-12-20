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
      { title: t("Balloon", "Ballon"), accent: t("styling", "design"), href: "/services/balloons", image: annaServicePhoto(34) },
      { title: t("Birthday", "Geburtstags"), accent: t("decoration", "dekoration"), image: annaServicePhoto(50) },
      { title: t("Wedding", "Hochzeits"), accent: t("decoration", "dekoration"), image: annaServicePhoto(10) },
      { title: t("Christmas", "Weihnachts"), accent: t("decoration", "dekoration"), image: annaServicePhoto(6) },
      { title: t("Cake", "Torten"), accent: t("design", "design"), href: "/services/cakes", image: annaServicePhoto(60) },
      { title: t("Scented", "Duft"), accent: t("candles", "kerzen"), href: "/services/scented-candles", image: annaServicePhoto(13) },
      { title: t("Baby", "Baby"), accent: t("shower", "shower"), image: annaServicePhoto(21) },
    ],
    itemCtaLabel: t("Explore more →", "Mehr entdecken →"),
  };
}
