import type { Translate } from "@/_components/SiteLanguage";
import type { AboutPageData } from "@/types/about";
import type { AboutUsData } from "@/types/home";
import { brandName } from "./dekoBrand";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { clients, getFaq, getNewsletter } from "./sharedContent";

export function getAboutUs(t: Translate): AboutUsData {
  return {
    eyebrow: t("About the studio", "Über das Studio"),
    heading: { title: "Anna Events", scriptWord: "by Anna" },
    description: t(
      "My name is Anna, a dynamic young woman with a great deal of determination. I started building my own project, which, through determination and perseverance, eventually became my profession. I began by organizing events with the goal of establishing my brand, LUMIÈRE PARTY & MORE ANNA EVENTI.\n\nWhat I offer my clients is the magic I want to bring to their special day. I create complete decorations using balloons and decorative elements, personalized names, themed cake designs, place settings with customized accessories, and lots of love, ensuring that every wish comes true. I carefully plan every little detail to make each event truly special.",
      "Mein Name ist Anna, eine dynamische junge Frau mit großer Entschlossenheit. Ich begann, mein eigenes Projekt aufzubauen, das durch Entschlossenheit und Ausdauer schließlich zu meinem Beruf wurde. Ich begann damit, Veranstaltungen zu organisieren, um meine Marke LUMIÈRE PARTY & MORE ANNA EVENTI aufzubauen.\n\nWas ich meinen Kundinnen und Kunden bieten möchte, ist die Magie, die ich an ihrem besonderen Tag schaffen will. Ich gestalte komplette Dekorationen mit Ballons und dekorativen Elementen, personalisierten Namen, thematisch abgestimmten Tortendesigns, gedeckten Tischen mit individuellen Accessoires und viel Liebe, damit jeder Wunsch wahr wird. Ich plane jedes kleine Detail sorgfältig, damit jede Veranstaltung wirklich besonders wird.",
    ),
    bullets: [
      t("Individually planned décor", "Individuell geplante Dekoration"),
      t(
        "Decorations created with love",
        "Dekorationen, die mit Liebe gestaltet werden",
      ),
    ],
    signature: {
      initials: "A",
      name: "Anna",
      role: t("Event & balloon decoration", "Event- & Ballondekoration"),
    },
    portraitImage:
      "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/49.jpg",
    portraitAlt: t("Portrait of Anna", "Porträt von Anna"),
    circleText: brandName + " • " + "Decor",
  };
}

export function getAboutPage(t: Translate): AboutPageData {
  return {
    heroSlides: [
      {
        image: dekoEventsPhoto(29).src,
        tag: t("The studio", "Das Studio"),
        title: brandName,
        description: t(
          "Personalised event and balloon décor from <span>Wülfrath</span>.",
          "Individuelle Event- und Ballondekoration aus <span>Wülfrath</span>.",
        ),
      },
    ],
    weddingTeamData: {
      eyebrow: t("Inside the studio", "Aus dem Studio"),
      heading: {
        title: t("Design in the", "Ein Blick auf die"),
        scriptWord: t("details", "Details"),
      },
      members: [
        {
          name: t("Colour", "Farbe"),
          role: t("The palette", "Die Farbpalette"),
          image: dekoEventsPhoto(48).src,
          imageFirst: true,
          imageAlt: t(
            "Teal fabric, gold accents and matching balloons",
            "Petrolfarbener Stoff, goldene Akzente und passende Ballons",
          ),
          paragraphs: [
            t(
              "A fabric sample or a favourite colour can be the starting point for the entire backdrop. Here, teal draping picks up the colour of the balloons.",
              "Ein Stoffmuster oder eine Lieblingsfarbe kann den Ton für die ganze Kulisse angeben. Hier greift der petrolfarbene Stoff die Farbe der Ballons auf.",
            ),
          ],
        },
        {
          name: t("Lettering", "Schriftzüge"),
          role: t("The personal touch", "Die persönliche Note"),
          image: dekoEventsPhoto(22).src,
          imageFirst: false,
          imageAlt: t(
            "A personalised First Communion sign with blue lettering",
            "Ein personalisiertes Kommunionsschild mit blauer Schrift",
          ),
          paragraphs: [
            t(
              "A name or a date turns a backdrop into a keepsake in photos. The blue lettering on this sign ties in with the balloon garland.",
              "Ein Name oder ein Datum macht die Kulisse zum Erinnerungsstück auf Fotos. Die blaue Schrift auf diesem Schild passt zur Ballongirlande.",
            ),
          ],
        },
      ],
    },
    contactFaqData: getFaq(t),
    portfolioNewsletterData: getNewsletter(t, dekoEventsPhoto(43).src),
    portfolioClientsData: clients,
  };
}
