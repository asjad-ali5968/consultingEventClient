import type { Translate } from "@/_components/SiteLanguage";
import type { ContactFaqData } from "@/types/about";
import type { StudioHighlightsData } from "@/types/home";
import type { PortfolioNewsletterData } from "@/types/sharedSections";
import { dekoEventsPhoto } from "./dekoEventsPhotos";

export function getStudioHighlights(t: Translate): StudioHighlightsData {
  return {
    backgroundImage: dekoEventsPhoto(48).src,
    items: [
      {
        title: t("Birthday details", "Geburtstagsdetails"),
        description: t("Balloons frame an illuminated birthday number. A name on the backdrop makes the setting personal.",
          "Ballons rahmen eine leuchtende Geburtstagszahl ein. Der Name auf der Kulisse macht die Dekoration persönlich."),
      },
      {
        title: t("Wedding entrances", "Hochzeitsempfang"),
        description: t("White balloon columns tied with bows welcome guests at the wedding entrance.",
          "Weiße Ballonsäulen mit Schleifen empfangen die Hochzeitsgäste am Eingang."),
      },
      {
        title: t("A welcome for baby", "Ein Fest fürs Baby"),
        description: t("Soft greens, ivory balloons and a little teddy bear come together around a personalised backdrop.",
          "Sanfte Grüntöne, elfenbeinfarbene Ballons und ein kleiner Teddybär umrahmen eine personalisierte Kulisse."),
      },
    ],
  };
}

export function getFaq(t: Translate): ContactFaqData {
  return {
    eyebrow: "FAQ",
    heading: { title: t("Your", "Deine"), scriptWord: t("questions", "Fragen") },
    description: t("A few things you might want to know before getting in touch with Gessica.",
      "Was du vielleicht wissen möchtest, bevor du Gessica schreibst."),
    items: [
      { question: t("Which occasions do you decorate?", "Für welche Anlässe dekorierst du?"),
        answer: t("Birthdays, weddings, baptisms and baby showers. Share your occasion and the setting you have in mind.",
          "Geburtstage, Hochzeiten, Taufen und Babypartys. Erzähl mir von deinem Anlass und davon, wo du feiern möchtest.") },
      { question: t("Where are you based?", "Wo bist du zu Hause?"),
        answer: t("In Wülfrath, North Rhine-Westphalia. Include the venue in your enquiry so we can discuss your location.",
          "In Wülfrath in Nordrhein-Westfalen. Nenne mir in deiner Anfrage den Veranstaltungsort, damit wir die Details besprechen können.") },
      { question: t("Can I choose my own colours?", "Kann ich meine Farben selbst wählen?"),
        answer: t("Yes. Try the colour palettes in the celebration designer, or tell Gessica about your own combination.",
          "Ja. Probiere die Farbpaletten im Konfigurator aus oder verrate Gessica deine eigene Farbkombination.") },
      { question: t("What should I include in my enquiry?", "Was gehört in meine Anfrage?"),
        answer: t("Start with the occasion, date and venue. Favourite colours, a name or a photo of the space can help shape the design.",
          "Am besten nennst du Anlass, Datum und Ort. Lieblingsfarben, ein Name oder ein Foto vom Raum helfen beim Entwurf.") },
      { question: t("How can I request a quote?", "Wie kann ich ein Angebot anfragen?"),
        answer: t("Choose a design on the homepage or message @dekoevents_bygessica on Instagram with your event details.",
          "Wähle auf der Startseite einen Entwurf oder schick deine Eckdaten auf Instagram an @dekoevents_bygessica.") },
    ],
  };
}

export function getNewsletter(t: Translate, image: string): PortfolioNewsletterData {
  return {
    image: { src: image, alt: "" },
    eyebrow: t("Your event", "Dein Fest"),
    heading: { title: t("Get a personalised", "Dein persönliches"), scriptWord: t("quote", "Angebot") },
    description: t("Leave your details for a decoration enquiry.", "Hinterlasse deine Kontaktdaten für eine Dekoanfrage."),
    form: {
      action: "#", method: "post",
      fields: {
        name: { placeholder: t("Full name *", "Vollständiger Name *"), autoComplete: "name" },
        email: { placeholder: t("Email address *", "E-Mail-Adresse *"), autoComplete: "email" },
      },
      submitLabel: t("Send", "Senden"),
    },
  };
}

export const clients = {
  clientLogos: [1, 2, 3, 4, 5, 6].map((number) => `/img/clients/${number}.png`),
  moveIntervalMs: 5000,
};
