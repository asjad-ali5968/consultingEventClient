import type { Translate } from "@/_components/SiteLanguage";
import { clients, getNewsletter } from "./sharedContent";
import type { PortfolioPageData, PortfolioPhoto } from "@/types/portfolio";
import { dekoEventsPhoto } from "@/helper/dekoEventsPhotos";

const portfolioCaptions: Array<[english: string, german: string, category: PortfolioPhoto["category"]]> = [
  ["Cream and gold balloon arch with a teddy bear in a garden", "Cremefarbener und goldener Ballonbogen mit Teddybär im Garten", "events"],
  ["Blue and yellow balloons around a glowing 60th birthday sign", "Blaue und gelbe Ballons um eine leuchtende 60", "weddings"],
  ["White First Communion sign with blue lettering and a gold cross", "Weißes Kommunionsschild mit blauer Schrift und goldenem Kreuz", "weddings"],
  ["Burgundy and peach balloons beside a birthday backdrop", "Bordeaux- und apricotfarbene Ballons neben einer Geburtstagskulisse", "weddings"],
  ["Muted green balloons beside a teddy bear", "Ballons in gedecktem Grün neben einem Teddybären", "couples"],
  ["Pink and burgundy balloons around a personalized Lana backdrop", "Rosa und bordeauxfarbene Ballons um eine Kulisse mit dem Namen Lana", "couples"],
  ["Pastel balloons arranged in a rainbow display", "Pastellfarbene Ballons als Regenbogen arrangiert", "couples"],
  ["Blue and yellow 60th birthday backdrop with a patterned pedestal", "Blau-gelbe Kulisse zum 60. Geburtstag mit gemustertem Podest", "events"],
  ["Blue and yellow balloon arrangement framing a birthday sign", "Blau-gelbes Ballonarrangement um ein Geburtstagsschild", "weddings"],
  ["Close-up of a blue and yellow 60th birthday display", "Nahaufnahme der blau-gelben Dekoration zum 60. Geburtstag", "weddings"],
  ["White and yellow accent balloons beside a blue birthday panel", "Weiße und gelbe Ballons neben einer blauen Geburtstagswand", "weddings"],
  ["Illuminated 60th birthday lettering with yellow balloon flowers", "Leuchtende 60 mit gelben Ballonblüten", "weddings"],
  ["Blue and yellow table settings leading to a birthday backdrop", "Blau-gedeckte Festtafel mit gelben Akzenten vor einer Geburtstagskulisse", "events"],
  ["Long celebration tables with blue and yellow centerpieces", "Lange Festtafeln mit blau-gelbem Tischschmuck", "events"],
  ["Full blue and yellow birthday balloon display", "Blau-gelbe Geburtstagskulisse in der Gesamtansicht", "events"],
  ["Burgundy balloon arch beside a glowing number 50", "Bordeauxfarbener Ballonbogen neben einer leuchtenden 50", "events"],
  ["Burgundy and pink garland with a gold butterfly", "Rosa und bordeauxfarbene Girlande mit goldenem Schmetterling", "weddings"],
  ["50th birthday backdrop with illuminated numerals", "Kulisse zum 50. Geburtstag mit leuchtenden Ziffern", "events"],
  ["Pink cake on a striped pedestal beside a burgundy garland", "Rosa Torte auf einem gestreiften Podest neben einer bordeauxfarbenen Girlande", "weddings"],
  ["Peach and burgundy balloons framing a personalized birthday panel", "Apricot- und bordeauxfarbene Ballons um eine personalisierte Geburtstagswand", "weddings"],
  ["Blue and white First Communion backdrop with a gold cross", "Blau-weiße Kommunionskulisse mit goldenem Kreuz", "events"],
  ["Personalized First Communion sign with gold and blue accents", "Personalisiertes Kommunionsschild mit goldenen und blauen Akzenten", "weddings"],
  ["Blue balloon garland beside a white First Communion display", "Blaue Ballongirlande neben einer weißen Kommunionskulisse", "weddings"],
  ["First Communion cake with gold cross decorations", "Kommunionstorte mit goldenen Kreuzen", "weddings"],
  ["Pair of white balloon columns at a wedding entrance", "Zwei weiße Ballonsäulen am Eingang einer Hochzeit", "events"],
  ["White wedding balloon column with a large bow", "Weiße Ballonsäule mit großer Schleife zur Hochzeit", "couples"],
  ["Close-up of a white wedding balloon arrangement", "Nahaufnahme eines weißen Ballonarrangements zur Hochzeit", "couples"],
  ["Wedding favors printed with a personalized Mr. and Mrs. inscription", "Gastgeschenke zur Hochzeit mit personalisiertem Mr.-und-Mrs.-Aufdruck", "weddings"],
  ["Green and cream balloons with teddy bears at a naming celebration", "Grüne und cremefarbene Ballons mit Teddybären zu einem Namensfest", "events"],
  ["Personalized cream backdrop with green and ivory balloons", "Personalisierte cremefarbene Kulisse mit grünen und elfenbeinfarbenen Ballons", "weddings"],
  ["Muted green balloon cluster and a teddy bear detail", "Detail eines Teddybären neben Ballons in gedecktem Grün", "couples"],
  ["Cream and blue balloon garland around a teddy bear backdrop", "Cremefarbene und blaue Ballongirlande um eine Teddybärkulisse", "events"],
  ["Blue and gold balloon gift arrangement with a teddy bear", "Blau-goldenes Ballongeschenk mit einem Teddybären", "couples"],
  ["Pink and cream balloon gift display with a teddy bear", "Rosa-cremefarbenes Ballongeschenk mit Teddybär", "couples"],
  ["Personalized pink balloon with a ribbon bow", "Personalisierter rosa Ballon mit Schleife", "couples"],
  ["Teddy bear with a pink ribbon among cream balloons", "Teddybär mit rosa Band zwischen cremefarbenen Ballons", "couples"],
  ["Pink and cream balloon display staged in a bedroom", "Rosa und cremefarbene Ballondekoration in einem Schlafzimmer", "couples"],
  ["Pastel balloons suspended over a bed", "Pastellfarbene Ballons über einem Bett", "couples"],
  ["Collage of pink balloon and teddy bear decorations", "Collage mit rosa Ballons und Teddybärdekoration", "couples"],
  ["Pastel birthday backdrop with a glowing number four", "Pastellfarbene Geburtstagskulisse mit leuchtender Vier", "events"],
  ["Rainbow balloon arch and number four birthday display", "Regenbogen-Ballonbogen und leuchtende Vier zum Geburtstag", "weddings"],
  ["Purple personalized Azzurra lettering", "Personalisierter violetter Schriftzug mit dem Namen Azzurra", "couples"],
  ["Peach and cream birthday display with an illuminated number one", "Apricot- und cremefarbene Geburtstagskulisse mit leuchtender Eins", "events"],
  ["Pink first birthday backdrop with bows and a cake stand", "Rosa Kulisse zum ersten Geburtstag mit Schleifen und Tortenständer", "events"],
  ["Pastel balloon detail beside an illuminated number one", "Pastellfarbene Ballons neben einer leuchtenden Eins im Detail", "weddings"],
  ["Full pink first birthday display with balloon columns", "Rosa Kulisse mit Ballonsäulen zum ersten Geburtstag", "events"],
  ["Close-up of the pink and lavender first birthday balloons", "Nahaufnahme der rosa- und lavendelfarbenen Geburtstagsballons", "weddings"],
  ["Teal and gold balloon garland with draped fabric", "Petrolfarbene und goldene Ballongirlande mit drapiertem Stoff", "events"],
  ["Teal balloon backdrop with gold accents and draped fabric", "Petrolfarbene Ballonkulisse mit goldenen Akzenten und Stoffbahnen", "events"],
  ["Collage of teal and gold decorations for an 18th birthday", "Collage der petrolfarbenen und goldenen Dekoration zum 18. Geburtstag", "weddings"],
];

export function getPortfolioPage(t: Translate): PortfolioPageData {
  return {
    heroSlides: [{
      image: dekoEventsPhoto(20).src, tag: t("Selected work", "Ausgewählte Arbeiten"),
      title: t("Event décor by <span>Deko Events</span>", "Festdekoration von <span>Deko Events</span>"),
      description: t("Explore Gessica’s balloon installations and <span>personal details</span>.", "Entdecke Gessicas Balloninstallationen und <span>persönliche Details</span>."),
    }],
    masonry: {
      categories: [
        { label: t("All", "Alle"), value: "all" }, { label: t("Events", "Feste"), value: "weddings" },
        { label: t("Balloons", "Ballons"), value: "couples" }, { label: t("Installations", "Installationen"), value: "events" },
      ],
      photos: portfolioCaptions.map(([english, german, category], index) => ({
        ...dekoEventsPhoto(index + 1), alt: t(english, german), category,
      })),
    },
    newsletter: getNewsletter(t, dekoEventsPhoto(9).src), clients,
  };
}
