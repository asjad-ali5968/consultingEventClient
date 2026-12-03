import type { Translate } from "@/_components/SiteLanguage";
import type { ContactPageData } from "@/types/contact";
import { instagramHandle } from "./dekoBrand";
import { dekoEventsPhoto } from "./dekoEventsPhotos";
import { clients, getFaq, getNewsletter } from "./sharedContent";

export function getContactPage(t: Translate): ContactPageData {
  return {
    heroSlides: [{
      image: dekoEventsPhoto(40).src, tag: t("Get in touch", "Schreib uns"),
      title: t("Contact Deko Events", "Kontakt zu Deko Events"),
      description: t("Tell Gessica about <span>your celebration</span>.", "Erzähl Gessica von <span>deinem Fest</span>."),
    }],
    contactDetailsData: {
      left: {
        title: t("Contact details", "Kontaktdaten"),
        items: {
          instagram: { label: t("Enquiries & bookings", "Anfrage & Buchung"), value: instagramHandle },
          address: { label: t("Studio location", "Standort"), lines: ["Wülfrath", t("North Rhine-Westphalia, Germany", "Nordrhein-Westfalen, Deutschland")] },
        },
      },
      right: {
        title: t("Get in touch", "Deine Anfrage"),
        description: t("Tell Gessica about the occasion, date and venue.", "Erzähl Gessica von deinem Anlass, deinem Termin und dem Veranstaltungsort."),
        form: {
          placeholders: {
            name: t("Your name *", "Dein Name *"), email: t("Your email *", "Deine E-Mail-Adresse *"),
            phone: t("Phone number *", "Telefonnummer *"), subject: t("Subject *", "Betreff *"), message: t("Message *", "Nachricht *"),
          },
          submitLabel: t("Send message", "Nachricht senden"),
        },
      },
    },
    contactMapData: {
      iframeTitle: t("Map of Wülfrath", "Karte von Wülfrath"),
      src: "https://www.google.com/maps?q=W%C3%BClfrath%2C+NRW%2C+Deutschland&z=12&output=embed", loading: "eager",
    },
    contactFaqData: getFaq(t), newsletter: getNewsletter(t, dekoEventsPhoto(40).src), clients,
  };
}
