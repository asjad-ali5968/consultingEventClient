import type { PortfolioPageData, PortfolioPhoto } from "@/types/portfolio";
import { dekoEventsPhoto } from "@/helper/dekoEventsPhotos";

const portfolioCaptions: Array<[alt: string, category: PortfolioPhoto["category"]]> = [
  ["Cream and gold balloon arch with a teddy bear in a garden", "events"],
  ["Blue and yellow balloons around a glowing 60th birthday sign", "weddings"],
  ["White confirmation sign with blue lettering and a gold cross", "weddings"],
  ["Burgundy and peach balloons beside a birthday backdrop", "weddings"],
  ["Muted green balloons beside a teddy bear", "couples"],
  ["Pink and burgundy balloons around a personalized Lana backdrop", "couples"],
  ["Pastel balloons arranged in a rainbow display", "couples"],
  ["Blue and yellow 60th birthday backdrop with a patterned pedestal", "events"],
  ["Blue and yellow balloon arrangement framing a birthday sign", "weddings"],
  ["Close-up of a blue and yellow 60th birthday display", "weddings"],
  ["White and yellow accent balloons beside a blue birthday panel", "weddings"],
  ["Illuminated 60th birthday lettering with yellow balloon flowers", "weddings"],
  ["Blue and yellow table settings leading to a birthday backdrop", "events"],
  ["Long celebration tables with blue and yellow centerpieces", "events"],
  ["Full blue and yellow birthday balloon display", "events"],
  ["Burgundy balloon arch beside a glowing number 50", "events"],
  ["Burgundy and pink garland with a gold butterfly", "weddings"],
  ["50th birthday backdrop with illuminated numerals", "events"],
  ["Pink cake on a striped pedestal beside a burgundy garland", "weddings"],
  ["Peach and burgundy balloons framing a personalized birthday panel", "weddings"],
  ["Blue and white confirmation backdrop with a gold cross", "events"],
  ["Personalized confirmation sign with gold and blue accents", "weddings"],
  ["Blue balloon garland beside a white confirmation display", "weddings"],
  ["Confirmation cake with gold cross decorations", "weddings"],
  ["Pair of white balloon columns at a wedding entrance", "events"],
  ["White wedding balloon column with a large bow", "couples"],
  ["Close-up of a white wedding balloon arrangement", "couples"],
  ["Wedding favors printed with a personalized Mr. and Mrs. inscription", "weddings"],
  ["Green and cream balloons with teddy bears at a naming celebration", "events"],
  ["Personalized cream backdrop with green and ivory balloons", "weddings"],
  ["Muted green balloon cluster and a teddy bear detail", "couples"],
  ["Cream and blue balloon garland around a teddy bear backdrop", "events"],
  ["Blue and gold balloon gift arrangement with a teddy bear", "couples"],
  ["Pink and cream balloon gift display with a teddy bear", "couples"],
  ["Personalized pink balloon with a ribbon bow", "couples"],
  ["Teddy bear with a pink ribbon among cream balloons", "couples"],
  ["Pink and cream balloon display staged in a bedroom", "couples"],
  ["Pastel balloons suspended over a bed", "couples"],
  ["Collage of pink balloon and teddy bear decorations", "couples"],
  ["Pastel birthday backdrop with a glowing number four", "events"],
  ["Rainbow balloon arch and number four birthday display", "weddings"],
  ["Purple personalized Azzurra lettering", "couples"],
  ["Peach and cream birthday display with an illuminated number one", "events"],
  ["Pink first birthday backdrop with bows and a cake stand", "events"],
  ["Pastel balloon detail beside an illuminated number one", "weddings"],
  ["Full pink first birthday display with balloon columns", "events"],
  ["Close-up of the pink and lavender first birthday balloons", "weddings"],
  ["Teal and gold balloon garland with draped fabric", "events"],
  ["Teal balloon backdrop with gold accents and draped fabric", "events"],
  ["Collage of teal and gold decorations for an 18th birthday", "weddings"],
];

export const portfolioPageData: PortfolioPageData = {
  heroSlides: [
    {
      image:
        "https://res.cloudinary.com/dzjyyemdr/image/upload/v1777882089/20_v45smo.webp",
      tag: "Dream Maker",
      title:
        "Luxury Event Decor & Floral Design for <b><span>Elegant Celebrations</span></b>",
      description:
        "We would love to meet up and chat about how we can make <span>your dream</span> Event happen!",
    },
  ],
  masonry: {
    categories: [
      { label: "All", value: "all" },
      { label: "Event", value: "weddings" },
      { label: "Ballons", value: "couples" },
      { label: "Luxury", value: "events" },
    ],
    photos: portfolioCaptions.map(([alt, category], index) => ({
      ...dekoEventsPhoto(index + 1),
      alt,
      category,
    })),
  },
  reviewsData: {
    backgroundImage:
      "https://res.cloudinary.com/dzjyyemdr/image/upload/v1777882074/3_nqxrls.webp",
    starsText: "★★★★★",
    items: [
      {
        name: "L. Mata",
        message:
          "Dora is communicative, reasonably priced & most of all she delivered as expected. Love the balloons!! Will def book her again for my next event. Thanks Lia!!",
      },
      {
        name: "M.Austin",
        message:
          "Dora Design should be your first stop for any event. They are extremely professional and patient with their clients (my experiences has always been top tier). The work load and effort that is put into the work was definitely worth my coins. Stay bless and continue to Beasty Events Decor.",
      },
      {
        name: "Pedro Lawrence",
        message:
          "I honestly have to admit I was not sure what to expect at first, but after my experience, it was nothing short of amazing. From the hospitality to pricing, the quality of service was very impressive. Everything was really great. I recommend it to anyone. You will not be disappointed.",
      },
    ],
  },
  newsletter: {
    image: {
      src: "https://res.cloudinary.com/dzjyyemdr/image/upload/v1777882067/9_zenzjg.webp",
      alt: "Couple holding hands on a bridge",
    },
    eyebrow: "Sign Up",
    heading: {
      title: "Get Personalized",
      scriptWord: "Quotation",
    },
    description:
      "For the latest inspiration and insider tips straight to your inbox.",
    form: {
      action: "#",
      method: "post",
      fields: {
        name: { placeholder: "Full Name *", autoComplete: "name" },
        email: { placeholder: "Email Address *", autoComplete: "email" },
      },
      submitLabel: "Send",
    },
  },
  clients: {
    clientLogos: [
      "/img/clients/1.png",
      "/img/clients/2.png",
      "/img/clients/3.png",
      "/img/clients/4.png",
      "/img/clients/5.png",
      "/img/clients/6.png",
    ],
    moveIntervalMs: 5000,
  },
};

export const { heroSlides, masonry, reviewsData, newsletter, clients } =
  portfolioPageData;
