import type { Translate } from "@/_components/SiteLanguage";
import type { HomePageData } from "@/types/home";
import { getAboutUs } from "./aboutData";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { getServices } from "./servicesData";
import { getStudioHighlights } from "./sharedContent";

export function getHomeData(t: Translate): HomePageData {
  return {
    heroData: {
      slides: [
        { image: dekoEventsPhoto(16).src, tag: "Deko Events by Gessica",
          title: t("Birthday décor with a personal touch", "Geburtstagsdeko mit persönlicher Note"),
          description: t("Your favourite colours, a name or a number. Let’s design <span>your celebration</span>.", "Deine Lieblingsfarben, ein Name oder eine Zahl. Gemeinsam gestalten wir <span>dein Fest</span>.") },
        { image: dekoEventsPhoto(40).src, tag: t("Balloon installations", "Ballondekoration"),
          title: t("A backdrop for their big day", "Eine Kulisse für den großen Tag"),
          description: t("Soft pastels and a glowing birthday number set the scene for <span>family photos</span>.", "Zarte Pastelltöne und eine leuchtende Geburtstagszahl bilden den Rahmen für <span>Familienfotos</span>.") },
        { image: dekoEventsPhoto(66).src, tag: t("Wedding décor", "Hochzeitsdekoration"),
          title: t("Wedding décor designed around your day", "Hochzeitsdeko, die zu euch passt"),
          description: t("From the entrance to the finishing touches, share <span>your vision</span> with Gessica.", "Vom Empfang bis zum letzten Detail gestaltet Gessica die Dekoration nach <span>euren Wünschen</span>.") },
      ],
    },
    servicesData: getServices(t),
    highlights: getStudioHighlights(t),
    aboutUsData: getAboutUs(t),
    portfolioData: {
      eyebrow: t("Selected work", "Ausgewählte Arbeiten"),
      heading: { title: t("Our", "Unser"), scriptWord: "Portfolio" },
      items: [
        { title: t("A 60th in blue and gold", "Ein 60. Geburtstag in Blau und Gold"), image: dekoEventsPhoto(15).src,
          description: t("Blue and yellow balloons frame the illuminated birthday number.", "Blaue und gelbe Ballons umrahmen die leuchtende Geburtstagszahl."),
          ctaHref: "/portfolio", ctaLabel: t("View the gallery", "Zur Galerie") },
        { title: t("First Communion in blue and white", "Erstkommunion in Blau und Weiß"), image: dekoEventsPhoto(21).src,
          description: t("A blue garland and a gold cross surround the white First Communion backdrop.", "Eine blaue Girlande und ein goldenes Kreuz schmücken die weiße Kommunionskulisse."),
          ctaHref: "/portfolio", ctaLabel: t("View the gallery", "Zur Galerie") },
        { title: t("A birthday in burgundy", "Ein Geburtstag in Bordeaux"), image: dekoEventsPhoto(19).src,
          description: t("A pink cake on a striped pedestal picks up the colours of the balloon garland.", "Eine rosa Torte auf einem gestreiften Podest greift die Farben der Ballongirlande auf."),
          ctaHref: "/portfolio", ctaLabel: t("View the gallery", "Zur Galerie") },
      ],
    },
    parallaxVideoData: {
      backgroundImage: dekoEventsPhoto(13).src, tag: t("From the portfolio", "Aus dem Portfolio"),
      heading: { title: t("A birthday in", "Ein Geburtstag in"), scriptWord: t("blue and gold", "Blau und Gold") },
      videoSrc: "/deko/birthday-in-blue.mp4",
      playAriaLabel: t("Play the birthday slideshow", "Bilderschau zum Geburtstag abspielen"), closeAriaLabel: t("Close slideshow", "Bilderschau schließen"),
    },
    pricingPlanData: {
      eyebrow: t("Décor packages", "Dekopakete"),
      heading: { title: t("Ideas for", "Ideen für"), scriptWord: t("your celebration", "dein Fest") },
      description: t("These settings are from Gessica’s portfolio. Choose a favourite as a starting point for your personal quote.",
        "Diese Dekorationen stammen aus Gessicas Portfolio. Dein Favorit kann der Ausgangspunkt für dein persönliches Angebot sein."),
      plans: [
        {
          title: t("A milestone in burgundy", "Ein runder Geburtstag in Bordeaux"), image: dekoEventsPhoto(16).src,
          description: t("Apricot and burgundy balloons climb one side of the backdrop. A glowing 50 stands on the other.",
            "Eine apricot- und bordeauxfarbene Ballongirlande steigt an der Kulisse empor. Auf der anderen Seite leuchtet die 50."),
          features: [t("Organic balloon garland", "Organische Ballongirlande"), t("Illuminated birthday number", "Leuchtende Geburtstagszahl"), t("Personalised backdrop", "Personalisierte Kulisse")],
        },
        {
          title: t("A garden celebration", "Ein Fest im Garten"), image: dekoEventsPhoto(1).src,
          description: t("Cream and sand tones pick up the garden light. A teddy bear sits between the balloon arch and the display stands.",
            "Creme- und Sandtöne greifen das Licht im Garten auf. Zwischen Ballonbogen und Podesten sitzt ein Teddybär."),
          features: [t("Neutral balloon arch", "Ballonbogen in Naturtönen"), t("Rounded backdrop", "Abgerundete Kulisse"), t("Display plinths", "Dekopodeste")],
        },
        {
          title: t("A white wedding entrance", "Ein Hochzeitsempfang in Weiß"), image: dekoEventsPhoto(25).src,
          description: t("Two white balloon columns frame the doorway where guests enter the celebration.",
            "Zwei weiße Ballonsäulen rahmen die Tür, durch die die Hochzeitsgäste eintreten."),
          features: [t("Matching balloon columns", "Zwei passende Ballonsäulen"), t("White ribbon bows", "Weiße Schleifen"), t("Entrance styling", "Dekoration am Eingang")],
        },
        {
          title: t("A teddy bear welcome", "Ein Empfang mit Teddybär"), image: dekoEventsPhoto(29).src,
          description: t("Soft green balloons surround a cream name panel, with a teddy bear at its base.",
            "Zartgrüne Ballons umrahmen die cremefarbene Namenskulisse. Zu ihren Füßen sitzt ein Teddybär."),
          features: [t("Sage and ivory palette", "Salbei und Elfenbein"), t("Personalised name panel", "Kulisse mit Namen"), t("Teddy bear detail", "Teddybär als Blickfang")],
        },
        {
          title: t("First Communion in blue", "Erstkommunion in Blau"), image: dekoEventsPhoto(21).src,
          description: t("A white panel, blue lettering and a gold cross form the centre of this First Communion setting.",
            "Eine weiße Kulisse mit blauer Schrift und goldenem Kreuz steht im Mittelpunkt dieser Kommunionsdeko."),
          features: [t("Blue and white balloons", "Blaue und weiße Ballons"), t("Gold cross detail", "Goldenes Kreuz"), t("Personalised lettering", "Persönlicher Schriftzug")],
        },
        {
          title: t("A rainbow birthday", "Ein Regenbogengeburtstag"), image: dekoEventsPhoto(40).src,
          description: t("A pastel balloon rainbow meets pink display plinths and a glowing number four.",
            "Ein Regenbogen aus Pastellballons trifft auf rosa Podeste und eine leuchtende Vier."),
          features: [t("Pastel balloon rainbow", "Regenbogen aus Pastellballons"), t("Illuminated number", "Leuchtzahl"), t("Pink display plinths", "Rosa Dekopodeste")],
        },
        {
          title: t("Teal and gold", "Petrol und Gold"), image: dekoEventsPhoto(48).src,
          description: t("Teal fabric falls from a gold frame beside a garland of teal, cream and gold balloons.",
            "Petrolfarbene Stoffbahnen fallen von einem goldenen Rahmen neben einer Girlande aus petrol-, creme- und goldfarbenen Ballons."),
          features: [t("Draped fabric", "Drapierte Stoffbahnen"), t("Gold frame", "Goldener Rahmen"), t("Balloon garland", "Ballongirlande")],
        },
      ],
    },
  };
}
