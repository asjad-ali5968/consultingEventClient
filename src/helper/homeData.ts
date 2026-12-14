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
        {
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/7.jpg",
          tag: "Anna Events",
          title: t(
            "Birthday décor with a personal touch",
            "Geburtstagsdeko mit persönlicher Note",
          ),
          description: t(
            "Your favourite colours, a name or a number. Let’s design <span>your celebration</span>.",
            "Deine Lieblingsfarben, ein Name oder eine Zahl. Gemeinsam gestalten wir <span>dein Fest</span>.",
          ),
        },
        {
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/14.jpg",
          tag: t("Balloon installations", "Ballondekoration"),
          title: t(
            "A backdrop for their big day",
            "Eine Kulisse für den großen Tag",
          ),
          description: t(
            "Soft pastels and a glowing birthday number set the scene for <span>family photos</span>.",
            "Zarte Pastelltöne und eine leuchtende Geburtstagszahl bilden den Rahmen für <span>Familienfotos</span>.",
          ),
        },
        {
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/51.jpg",
          tag: t("Wedding décor", "Hochzeitsdekoration"),
          title: t(
            "Wedding décor designed around your day",
            "Hochzeitsdeko, die zu euch passt",
          ),
          description: t(
            "From the entrance to the finishing touches, share <span>your vision</span> with Anna.",
            "Vom Empfang bis zum letzten Detail gestaltet Anna die Dekoration nach <span>euren Wünschen</span>.",
          ),
        },
      ],
    },
    servicesData: getServices(t),
    highlights: getStudioHighlights(t),
    aboutUsData: getAboutUs(t),
    portfolioData: {
      eyebrow: t("Selected work", "Ausgewählte Arbeiten"),
      heading: { title: t("Our", "Unser"), scriptWord: "Portfolio" },
      items: [
        {
          title: t(
            "A sweet first birthday",
            "Ein zauberhafter erster Geburtstag",
          ),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/52.jpg",
          description: t(
            "A soft pink balloon garland, glowing lights, a teddy bear and a beautifully styled cake create a dreamy first birthday celebration.",
            "Eine zartrosa Ballongirlande, funkelnde Lichter, ein Teddybär und eine liebevoll dekorierte Torte machen den ersten Geburtstag zu einem zauberhaften Fest.",
          ),
          ctaHref: "/portfolio",
          ctaLabel: t("View the gallery", "Zur Galerie"),
        },
        {
          title: t("A romantic table setting", "Eine romantische Festtafel"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/48.jpg",
          description: t(
            "Soft pink roses, warm fairy lights and a personalized place card create an intimate table detail.",
            "Zarte rosa Rosen, warme Lichter und eine personalisierte Tischkarte schaffen eine intime Tischdekoration.",
          ),
          ctaHref: "/portfolio",
          ctaLabel: t("View the gallery", "Zur Galerie"),
        },
        {
          title: t("Floral wedding favors", "Florale Hochzeitsmitgebsel"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/16.jpg",
          description: t(
            "Elegant white floral favors are arranged in clear boxes for a refined and personal wedding detail.",
            "Elegante weiße Blumenmitgebsel sind in transparenten Boxen arrangiert.",
          ),
          ctaHref: "/portfolio",
          ctaLabel: t("View the gallery", "Zur Galerie"),
        },
      ],
    },
    parallaxVideoData: {
      backgroundImage: dekoEventsPhoto(13).src,
      tag: t("From the portfolio", "Aus dem Portfolio"),
      heading: {
        title: t("A birthday in", "Ein Geburtstag in"),
        scriptWord: t("blue and gold", "Blau und Gold"),
      },
      videoSrc: "https://res.cloudinary.com/y0j8ldna/video/upload/v1797262916/videoclip.mp4",
      playAriaLabel: t(
        "Play the birthday slideshow",
        "Bilderschau zum Geburtstag abspielen",
      ),
      closeAriaLabel: t("Close slideshow", "Bilderschau schließen"),
    },
    pricingPlanData: {
      eyebrow: t("Décor packages", "Dekopakete"),
      heading: {
        title: t("Ideas for", "Ideen für"),
        scriptWord: t("your celebration", "dein Fest"),
      },
      description: t(
        "These settings are from Anna’s portfolio. Choose a favourite as a starting point for your personal quote.",
        "Diese Dekorationen stammen aus Annas Portfolio. Dein Favorit kann der Ausgangspunkt für dein persönliches Angebot sein.",
      ),
      plans: [
        {
          title: t(
            "Boss Baby first birthday",
            "Boss-Baby-Feier zum ersten Geburtstag",
          ),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/51.jpg",
          description: t(
            "Celebrate a first birthday with a Boss Baby backdrop, personalised name details and a striking blue, white and silver balloon display.",
            "Feiere den ersten Geburtstag mit einer Boss-Baby-Kulisse, personalisiertem Namensschriftzug und einer eindrucksvollen Ballondekoration in Blau, Weiß und Silber.",
          ),
          features: [
            t(
              "Boss Baby themed backdrop",
              "Boss-Baby-Kulisse",
            ),
            t("Custom name and age details", "Individueller Name und Altersangabe"),
            t("Blue and silver balloon styling", "Ballondekoration in Blau und Silber"),
          ],
        },
        {
          title: t("A pink birthday table", "Eine pinke Geburtstagsfeier"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/47.jpg",
          description: t(
            "A beautifully set pink table, flowing linen and candlelight make every birthday guest feel welcomed.",
            "Eine liebevoll gedeckte pinke Tafel, weicher Stoff und Kerzenlicht heißen jeden Geburtstagsgast willkommen.",
          ),
          features: [
            t("Coordinated table styling", "Abgestimmte Tischdekoration"),
            t("Personalised place cards", "Personalisierte Platzkarten"),
            t("Candlelit ambience", "Stimmungsvolle Beleuchtung"),
          ],
        },
        {
          title: t("Personalised party table", "Personalisierte Festtafel"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/42.jpg",
          description: t(
            "Elegant place settings, menu cards and soft floral details create a polished celebration table.",
            "Elegante Platzdeckungen, Menükarten und zarte Blüten gestalten eine stilvolle Festtafel.",
          ),
          features: [
            t("Custom menu cards", "Individuelle Menükarten"),
            t("Floral centrepieces", "Florale Tischmitte"),
            t("Coordinated tableware", "Abgestimmtes Geschirr"),
          ],
        },
        {
          title: t("Blue and gold baby shower", "Babyshower in Blau und Gold"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/41.jpg",
          description: t(
            "A sky-blue balloon arch, neutral spheres and gold accents welcome a baby with warmth and elegance.",
            "Ein himmelblauer Ballonbogen, neutrale Kugeln und Goldakzente begrüßen das Baby warm und elegant.",
          ),
          features: [
            t("Balloon arch", "Ballonbogen"),
            t("Blue and gold palette", "Blau-Gold-Palette"),
            t("Personalised baby sign", "Personalisierter Babyschriftzug"),
          ],
        },
        {
          title: t("Rose and sage celebration", "Feier in Rosé und Salbei"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/27.jpg",
          description: t(
            "Soft rose, ivory and sage balloons blend with flowers and draping for an elegant event installation.",
            "Zarte Rosé-, Elfenbein- und Salbeitöne verbinden sich mit Blumen und Stoffbahnen zu einer eleganten Installation.",
          ),
          features: [
            t("Organic balloon styling", "Organische Ballondekoration"),
            t("Fresh floral accents", "Frische Blumenakzente"),
            t("Elegant backdrop", "Elegante Kulisse"),
          ],
        },
        {
          title: t("Pink and blue dream party", "Traumparty in Pink und Blau"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/50.jpg",
          description: t(
            "A cheerful cake table is surrounded by pastel pink and blue balloons, bows and golden details.",
            "Eine fröhliche Torte steht umgeben von rosa und blauen Pastellballons, Schleifen und goldenen Details.",
          ),
          features: [
            t("Custom cake display", "Individuelle Tortendeko"),
            t("Pastel balloon arch", "Pastellfarbener Ballonbogen"),
            t("Styled celebration table", "Gestylter Festtisch"),
          ],
        },
        {
          title: t("Sunflower candle favours", "Sonnenblumen-Kerzenmitgebsel"),
          image:
            "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/13.jpg",
          description: t(
            "Handmade yellow candles in glass boxes make charming, personalised gifts for a warm celebration.",
            "Handgefertigte gelbe Kerzen in Glasboxen sind liebevolle, personalisierte Geschenke für ein besonderes Fest.",
          ),
          features: [
            t("Personalised thank-you tags", "Personalisierte Dankeskarten"),
            t("Sunflower details", "Sonnenblumenmotive"),
            t("Gift-ready packaging", "Geschenkfertige Verpackung"),
          ],
        },
      ],
    },
  };
}
