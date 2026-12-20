import type { Translate } from "@/_components/SiteLanguage";
import type { ContactPageData } from "@/types/contact";
import { instagramHandle } from "./dekoBrand";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { clients, getFaq, getNewsletter } from "./sharedContent";

export function getContactPage(t: Translate): ContactPageData {
  return {
    heroImage: "https://res.cloudinary.com/y0j8ldna/image/upload/v1797237723/48.jpg",
    contactDetailsData: {
      left: {
        items: {
          instagram: { label: t("Enquiries & bookings", "Anfrage & Buchung"), value: instagramHandle },
          address: { label: t("Studio location", "Standort"), lines: ["Wülfrath", t("North Rhine-Westphalia, Germany", "Nordrhein-Westfalen, Deutschland")] },
        },
      },
      right: {
        description: t("Tell Anna about the occasion, date and venue.", "Erzähl Anna von deinem Anlass, deinem Termin und dem Veranstaltungsort."),
      },
    },
    contactMapData: {
      iframeTitle: t("Map of Wülfrath", "Karte von Wülfrath"),
      src: "https://www.google.com/maps?q=W%C3%BClfrath%2C+NRW%2C+Deutschland&z=12&output=embed", loading: "lazy",
    },
    contactFaqData: getFaq(t), newsletter: getNewsletter(t, dekoEventsPhoto(40).src), clients,
  };
}
