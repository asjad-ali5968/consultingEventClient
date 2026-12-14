import type { Translate } from "@/_components/SiteLanguage";
import type { ServicesData } from "@/types/home";
import type { ServicesPageData } from "@/types/services";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { clients, getFaq, getNewsletter } from "./sharedContent";

const photoSrc = (number: number) => dekoEventsPhoto(number).src;
const annaServicePhoto = (number: number) =>
  `https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/${number}.jpg`;

export function getServices(t: Translate): ServicesData {
  return {
    eyebrow: t("The experience", "Das Erlebnis"),
    heading: { title: t("Explore our", "Unsere"), scriptWord: t("services", "Leistungen") },
    description: t("Discover balloon installations, party backdrops and personalised details for your celebration.",
      "Entdecke Balloninstallationen, Fotokulissen und persönliche Details für dein Fest."),
    items: [
      { title: t("Birthday", "Geburtstags"), accent: t("decoration", "dekoration"), image: annaServicePhoto(50) },
      { title: t("Wedding", "Hochzeits"), accent: t("decoration", "dekoration"), image: annaServicePhoto(10) },
      { title: t("Christmas", "Weihnachts"), accent: t("decoration", "dekoration"), image: annaServicePhoto(6) },
      { title: t("Cake", "Torten"), accent: t("design", "design"), image: annaServicePhoto(9) },
      { title: t("Scented", "Duft"), accent: t("candles", "kerzen"), image: annaServicePhoto(13) },
      { title: t("Baby", "Baby"), accent: t("shower", "shower"), image: annaServicePhoto(21) },
    ],
    itemCtaLabel: t("Explore more →", "Mehr entdecken →"),
  };
}

export function getServicesPage(t: Translate): ServicesPageData {
  return {
    heroSlides: [{
      image: photoSrc(16), tag: t("Our services", "Unsere Leistungen"), title: t("Décor for your celebration", "Dekoration für dein Fest"),
      description: t("From balloon garlands to a backdrop with <span>your name</span>.", "Von der Ballongirlande bis zur Kulisse mit <span>deinem Namen</span>."),
    }],
    servicesData: getServices(t), contactFaqData: getFaq(t), newsletter: getNewsletter(t, photoSrc(34)), clients,
  };
}
