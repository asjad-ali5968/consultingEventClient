import type { Translate } from "@/_components/SiteLanguage";
import { clients, getNewsletter } from "./sharedContent";
import type { PortfolioPageData, PortfolioPhoto } from "@/types/portfolio";
import { dekoEventsPhoto } from "@/helper/dekoEventsPhotos";

const annaPhoto = (number: number) =>
  `https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/${number}.jpg`;

const portfolioCaptions: Array<
  [english: string, german: string, category: PortfolioPhoto["category"]]
> = [
  [
    "Personalised Christmas cup gift with pine and a red bow",
    "Personalisierter Weihnachtspokal mit Tannengrün und roter Schleife",
    "christmas",
  ],
  [
    "Christmas floral arrangement with a checked red bow",
    "Weihnachtliches Blumenarrangement mit rot-karierter Schleife",
    "christmas",
  ],
  [
    "Festive floral jar decoration with a snowflake detail",
    "Festliche Blumen-Deko im Glas mit Schneeflockenmotiv",
    "christmas",
  ],
  [
    "Christmas gift jar wrapped with a red bow",
    "Weihnachtsglas-Geschenk mit roter Schleife",
    "christmas",
  ],
  [
    "Holiday gift decoration with lace and a checked ribbon",
    "Festliches Geschenk mit Spitze und kariertem Band",
    "christmas",
  ],
  [
    "Christmas dinner setting in a decorated dining room",
    "Weihnachtliches Dinner in einem festlich geschmückten Raum",
    "christmas",
  ],
  [
    "Pink and blue balloon backdrop with a birthday cake",
    "Rosa-blaue Ballonkulisse mit Geburtstagstorte",
    "balloons",
  ],
  [
    "White tiered celebration cake with floral details",
    "Weiße mehrstöckige Torte mit Blütendetails",
    "balloons",
  ],
  [
    "Personalised candle favours with sunflower decorations",
    "Personalisierte Kerzenmitgebsel mit Sonnenblumen",
    "favors",
  ],
  [
    "Wedding and Christmas gift card set",
    "Geschenkkarte mit Hochzeits- und Weihnachtsmotiv",
    "weddings",
  ],
  [
    "Blue floral favour box with a matching keepsake",
    "Blaue Blumen-Geschenkbox mit Erinnerungsstück",
    "favors",
  ],
  [
    "Rose and gold favour box with decorative jewellery",
    "Rosé-goldene Geschenkbox mit dekorativen Accessoires",
    "favors",
  ],
  [
    "Honeycomb candle favour in a clear gift box",
    "Wabenkerze als Mitbringsel in einer transparenten Box",
    "favors",
  ],
  [
    "Personalised heart gift set with honeycomb packaging",
    "Personalisiertes Herz-Geschenkset in Wabenverpackung",
    "favors",
  ],
  [
    "Amber drink favours with natural gift tags",
    "Bernsteinfarbene Getränke-Mitgebsel mit Naturanhängern",
    "favors",
  ],
  [
    "Rose gold party favour box with personalised decorations",
    "Rosa-goldene Partybox mit persönlicher Dekoration",
    "favors",
  ],
  [
    "Baby shower teddy keepsake plate",
    "Teddybär-Erinnerungsteller zur Babyshower",
    "baby",
  ],
  [
    "Pink wedding and Christmas gift set with mugs",
    "Rosa Hochzeits- und Weihnachts-Geschenkset mit Tassen",
    "weddings",
  ],
  [
    "Pink and blue baby gift box with a teddy bear",
    "Rosa-blaue Babygeschenkbox mit Teddybär",
    "baby",
  ],
  [
    "Rose gold gift box with personalised jewellery",
    "Roségoldene Geschenkbox mit personalisiertem Schmuck",
    "favors",
  ],
  [
    "Birthday teddy bear invitation and keepsake",
    "Geburtstagseinladung und Teddybär-Erinnerungsstück",
    "balloons",
  ],
  [
    "Personalised teddy bear baby plate",
    "Personalisierter Teddybär-Teller für das Baby",
    "baby",
  ],
  [
    "Christmas breakfast gift box with a mug and chocolate",
    "Weihnachtliche Geschenkbox mit Tasse und Schokolade",
    "christmas",
  ],
  [
    "Blue balloon arch with floral decorations",
    "Blauer Ballonbogen mit Blumendekoration",
    "balloons",
  ],
  [
    "Pink balloon setup with personalised name details",
    "Pinke Ballondekoration mit personalisierten Namensdetails",
    "balloons",
  ],
  [
    "Three-tier cake with balloons and floral decorations",
    "Dreistöckige Torte mit Ballons und Blumen",
    "balloons",
  ],
  [
    "Blue and gold welcome sign with balloon display",
    "Blau-goldenes Willkommensschild mit Ballondekoration",
    "balloons",
  ],
  [
    "Gold and rose balloon cake and table decoration",
    "Gold-rosé Ballons mit Torte und Tischdekoration",
    "balloons",
  ],
  [
    "Pastel pink and blue balloon backdrop",
    "Pastellrosa und blaue Ballonkulisse",
    "balloons",
  ],
  [
    "Personalised wedding table with cake and floral centrepieces",
    "Personalisierte Hochzeitstafel mit Torte und Blumenschmuck",
    "weddings",
  ],
  [
    "Pink wedding and celebration table setting",
    "Rosa Hochzeitstafel und Festdekoration",
    "weddings",
  ],
  [
    "Romantic place setting with menu cards and flowers",
    "Romantische Tischdekoration mit Menükarten und Blumen",
    "weddings",
  ],
  [
    "Balloon cake designs for a baby celebration",
    "Ballontortendesigns für eine Babyfeier",
    "baby",
  ],
  [
    "Blue and gold balloon cake display",
    "Blau-goldene Ballontortendekoration",
    "balloons",
  ],
  [
    "Pink and gold balloon cake display",
    "Rosa-goldene Ballontortendekoration",
    "balloons",
  ],
  [
    "Pink number four balloon decoration",
    "Pinke Zahl-vier-Ballondekoration",
    "balloons",
  ],
  [
    "Blue number five balloon decoration",
    "Blaue Zahl-fünf-Ballondekoration",
    "balloons",
  ],
  [
    "Blue number one balloon decoration",
    "Blaue Eins-Ballondekoration",
    "balloons",
  ],
  [
    "Pink number seven balloon decoration",
    "Pinke Sieben-Ballondekoration",
    "balloons",
  ],
  [
    "Gold celebration balloon arch with white balloons",
    "Goldene Fest-Ballonkulisse mit weißen Ballons",
    "balloons",
  ],
  [
    "Pink number four balloon party setup",
    "Pinke Vier-Ballonparty-Dekoration",
    "balloons",
  ],
  [
    "Rose gold number eight balloon party setup",
    "Roségoldene Acht-Ballondekoration",
    "balloons",
  ],
  [
    "Purple number one balloon party setup",
    "Violette Eins-Ballondekoration",
    "balloons",
  ],
  [
    "White number six balloon party setup",
    "Weiße Sechs-Ballondekoration",
    "balloons",
  ],
  [
    "Hello Kitty themed celebration cake",
    "Hallo-Kitty-Torte für die Feier",
    "balloons",
  ],
  [
    "Elephant themed woodland baby celebration cake",
    "Elefanten-Torte für eine Wald-Babyfeier",
    "baby",
  ],
  [
    "Pink and white floral birthday cake",
    "Rosa-weiße Blumen-Geburtstagstorte",
    "balloons",
  ],
  [
    "Pink wedding table with a floral centrepiece",
    "Rosa Hochzeitstafel mit Blumenmitte",
    "weddings",
  ],
  [
    "Romantic rose place setting with personalised signage",
    "Romantische Rosentischdeko mit personalisierten Schildern",
    "weddings",
  ],
  [
    "Pink and navy balloon birthday backdrop",
    "Rosa-navy Ballonkulisse zum Geburtstag",
    "balloons",
  ],
];

const additionalPortfolioPhotos: Array<
  [number, string, string, PortfolioPhoto["category"], number, number]
> = [
  [
    51,
    "Pink and white first birthday display with a teddy bear, cake and balloon arch",
    "Rosa-weiße Kulisse zum ersten Geburtstag mit Teddybär, Torte und Ballonbogen",
    "baby",
    1269,
    1662,
  ],
  [
    52,
    "Pink and white first birthday display with a teddy bear, cake and balloon arch",
    "Rosa-weiße Kulisse zum ersten Geburtstag mit Teddybär, Torte und Ballonbogen",
    "baby",
    1269,
    1662,
  ],
  [
    53,
    "Blue and white floral centerpiece with candles on a rustic wooden base",
    "Blau-weiße Blumenmitte mit Kerzen auf einem rustikalen Holzsockel",
    "weddings",
    1290,
    1229,
  ],
];

export function getPortfolioPage(t: Translate): PortfolioPageData {
  return {
    heroSlides: [
      {
        image: annaPhoto(53),
        tag: t("Selected work", "Ausgewählte Arbeiten"),
        title: t(
          "Event décor by <span>Anna Events</span>",
          "Festdekoration von <span>Anna Events</span>",
        ),
        description: t(
          "Explore Anna’s balloon installations and <span>personal details</span>.",
          "Entdecke Annas Balloninstallationen und <span>persönliche Details</span>.",
        ),
      },
    ],
    masonry: {
      categories: [
        { label: t("All", "Alle"), value: "all" },
        { label: t("Balloons", "Ballons"), value: "balloons" },
        { label: t("Weddings", "Hochzeiten"), value: "weddings" },
        { label: t("Baby", "Baby"), value: "baby" },
        { label: t("Christmas", "Weihnachten"), value: "christmas" },
        { label: t("Favours", "Mitgebsel"), value: "favors" },
      ],
      photos: [
        ...portfolioCaptions.map(([english, german, category], index) => ({
          src: annaPhoto(index + 1),
          alt: t(english, german),
          category,
          width: 1200,
          height: index % 4 === 0 ? 1500 : 1200,
        })).filter((_, index) => index !== 48),
        ...additionalPortfolioPhotos.map(
          ([number, english, german, category, width, height]) => ({
            src: annaPhoto(number),
            alt: t(english, german),
            category,
            width,
            height,
          }),
        ),
      ],
    },
    newsletter: getNewsletter(t, dekoEventsPhoto(9).src),
    clients,
  };
}
