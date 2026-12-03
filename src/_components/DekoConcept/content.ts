export type Language = "en" | "de";

export const palettes = [
  { id: "blush", name: "Blush Romance", colors: ["#c78386", "#ebc0b3", "#f2dfd0"] },
  { id: "champagne", name: "Champagne Elegance", colors: ["#ad8352", "#d8b990", "#f2e3ca"] },
  { id: "sage", name: "Sage Serenity", colors: ["#748675", "#a9b4a0", "#e5e0d1"] },
  { id: "pastel", name: "Pastel Celebration", colors: ["#bc9ac9", "#e3abc6", "#f2d4ba"] },
  { id: "pearl", name: "Classic White & Gold", colors: ["#bd9a58", "#f0e4cc", "#f7f4e9"] },
] as const;

export const copy = {
  en: {
    language: "Section language",
    experienceTag: "The Experience", experience: ["Watch the Magic", "Happen."],
    beats: ["It starts with an idea.", "Every detail matters.", "A little imagination.", "A moment to remember."],
    sceneLabel: "Illustrative celebration with a balloon arch, flowers and illuminated numbers", lettering: "For you",
    designerTag: "Your Ideas", designer: ["Design your", "celebration."],
    intro: "Choose an occasion, a palette and a style to see how they work together.",
    eventField: "Event Type", occasions: ["Wedding", "Birthday", "Baby Shower", "Baptism"],
    paletteField: "Colour Palette", styleField: "Décor Style",
    styles: ["Balloon arch", "Bow backdrop", "Draped canopy", "Rainbow picnic"],
    lights: "LED Décor", lightOptions: ["None", "Lettering", "Number"], lightSample: "LOVE",
    previewLabel: "Illustrative preview of your decorations", imageNote: "Concept imagery",
    quote: "Request a Personalised Quote", quoteSubject: "Décor enquiry",
  },
  de: {
    language: "Sprache der Abschnitte",
    experienceTag: "Das Erlebnis", experience: ["So entsteht", "Magie."],
    beats: ["Alles beginnt mit einer Idee.", "Jedes Detail zählt.", "Ein bisschen Fantasie.", "Ein Moment, der bleibt."],
    sceneLabel: "Illustrative Dekoration mit Ballonbogen, Blumen und beleuchteten Zahlen", lettering: "Für dich",
    designerTag: "Deine Ideen", designer: ["Gestalte dein", "eigenes Fest."],
    intro: "Wähle Anlass, Farben und Stil. Die Vorschau zeigt dir, wie deine Ideen zusammenwirken.",
    eventField: "Anlass", occasions: ["Hochzeit", "Geburtstag", "Babyshower", "Taufe"],
    paletteField: "Farbpalette", styleField: "Dekostil",
    styles: ["Ballonbogen", "Schleifenkulisse", "Stoffbaldachin", "Regenbogen-Picknick"],
    lights: "LED-Dekoration", lightOptions: ["Ohne", "Schriftzug", "Zahl"], lightSample: "LIEBE",
    previewLabel: "Illustrative Vorschau deiner Dekoration", imageNote: "Konzeptbild",
    quote: "Persönliches Angebot anfragen", quoteSubject: "Anfrage zur Dekoration",
  },
} as const;
