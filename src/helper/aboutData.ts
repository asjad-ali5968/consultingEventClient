import type { Translate } from "@/_components/SiteLanguage";
import type { AboutPageData } from "@/types/about";
import type { AboutUsData } from "@/types/home";
import { brandName } from "./dekoBrand";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { clients, getFaq, getNewsletter } from "./sharedContent";

export function getAboutUs(t: Translate): AboutUsData {
  return {
    eyebrow: t("About the studio", "Über das Studio"),
    heading: { title: "Deko Events", scriptWord: "by Gessica" },
    description: t(
      "I’m Gessica. I design event and balloon decorations in Wülfrath, North Rhine-Westphalia. I start with your occasion, the space and the colours you love. A name on a backdrop or a bow in just the right shade makes the setting yours.",
      "Ich bin Gessica und gestalte Event- und Ballondekoration in Wülfrath in Nordrhein-Westfalen. Am Anfang stehen dein Anlass, der Raum und deine Lieblingsfarben. Ein Name auf der Kulisse oder eine Schleife im passenden Farbton gibt der Dekoration deine persönliche Note.",
    ),
    bullets: [t("Individually planned décor", "Individuell geplante Dekoration"), t("Based in Wülfrath, NRW", "Zu Hause in Wülfrath, NRW")],
    signature: { initials: "DG", name: "Gessica", role: t("Event & balloon decoration", "Event- & Ballondekoration") },
    portraitImage: dekoEventsPhoto(44).src,
    portraitAlt: t("Pink and cream balloons framing a first birthday backdrop", "Rosa und cremefarbene Ballons umrahmen eine Kulisse zum ersten Geburtstag"),
    circleText: brandName + " • ",
  };
}

export function getAboutPage(t: Translate): AboutPageData {
  return {
    heroSlides: [{
      image: dekoEventsPhoto(29).src, tag: t("The studio", "Das Studio"), title: brandName,
      description: t("Personalised event and balloon décor from <span>Wülfrath</span>.", "Individuelle Event- und Ballondekoration aus <span>Wülfrath</span>."),
    }],
    weddingTeamData: {
      eyebrow: t("Inside the studio", "Aus dem Studio"),
      heading: { title: t("Design in the", "Ein Blick auf die"), scriptWord: t("details", "Details") },
      members: [
        { name: t("Colour", "Farbe"), role: t("The palette", "Die Farbpalette"), image: dekoEventsPhoto(48).src, imageFirst: true,
          imageAlt: t("Teal fabric, gold accents and matching balloons", "Petrolfarbener Stoff, goldene Akzente und passende Ballons"),
          paragraphs: [t("A fabric sample or a favourite colour can be the starting point for the entire backdrop. Here, teal draping picks up the colour of the balloons.", "Ein Stoffmuster oder eine Lieblingsfarbe kann den Ton für die ganze Kulisse angeben. Hier greift der petrolfarbene Stoff die Farbe der Ballons auf.")] },
        { name: t("Lettering", "Schriftzüge"), role: t("The personal touch", "Die persönliche Note"), image: dekoEventsPhoto(22).src, imageFirst: false,
          imageAlt: t("A personalised First Communion sign with blue lettering", "Ein personalisiertes Kommunionsschild mit blauer Schrift"),
          paragraphs: [t("A name or a date turns a backdrop into a keepsake in photos. The blue lettering on this sign ties in with the balloon garland.", "Ein Name oder ein Datum macht die Kulisse zum Erinnerungsstück auf Fotos. Die blaue Schrift auf diesem Schild passt zur Ballongirlande.")] },
      ],
    },
    contactFaqData: getFaq(t), portfolioNewsletterData: getNewsletter(t, dekoEventsPhoto(43).src), portfolioClientsData: clients,
  };
}
