import type { Translate } from "@/_components/SiteLanguage";
import type { ServicesData } from "@/types/home";
import type { ServicesPageData } from "@/types/services";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { clients, getFaq, getNewsletter } from "./sharedContent";

const photoSrc = (number: number) => dekoEventsPhoto(number).src;

export function getServices(t: Translate): ServicesData {
  return {
    eyebrow: t("The experience", "Das Erlebnis"),
    heading: { title: t("Explore our", "Unsere"), scriptWord: t("services", "Leistungen") },
    description: t("Discover balloon installations, party backdrops and personalised details for your celebration.",
      "Entdecke Balloninstallationen, Fotokulissen und persönliche Details für dein Fest."),
    items: [
      { title: t("Garden", "Deko im"), accent: t("décor", "Garten"), image: photoSrc(1), gallery: [46, 38, 32, 24, 43, 81].map(photoSrc) },
      { title: t("Birthday", "Zum"), accent: t("parties", "Geburtstag"), image: photoSrc(19), gallery: [photoSrc(24)] },
      { title: t("Balloon", "Dekoration mit"), accent: t("décor", "Ballons"), image: photoSrc(34) },
      { title: t("Indoor", "Deko für"), accent: t("décor", "Innenräume"), image: photoSrc(38) },
      { title: t("Personalised", "Persönliche"), accent: t("details", "Details"), image: photoSrc(54) },
      { title: t("Wedding", "Zur"), accent: t("décor", "Hochzeit"), image: photoSrc(66) },
      { title: t("Balloon", "Geschenke mit"), accent: t("gifts", "Ballons"), image: photoSrc(170) },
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
