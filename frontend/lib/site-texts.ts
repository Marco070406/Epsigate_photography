/** A photo of the « Nos chasseurs d'images » strip. */
export interface FieldPhoto {
  src: string;
  /** What the photo shows, for screen readers and search engines */
  alt: string;
}

/** Texts and photos of the pages, managed in the « Pages » tab of the admin. */
export interface SiteTexts {
  homeTitle: string;
  homeIntro: string;
  homeQuote: string;
  photographerName: string;
  photographerPhoto: string;
  bandTitle: string;
  bandText: string;
  aboutTitle: string;
  aboutHeading: string;
  /** One paragraph per line */
  aboutText: string;
  fieldPhotos: FieldPhoto[];
  facebookUrl: string;
  instagramUrl: string;
}

export type TextKey = Exclude<keyof SiteTexts, "fieldPhotos" | "photographerPhoto">;

/** Words of the studio's PDF portfolio, shown until they are changed in the admin. */
export const DEFAULT_SITE_TEXTS: SiteTexts = {
  homeTitle: "Vivez l’instant présent.",
  homeIntro:
    "Découvrez mon univers visuel, où chaque image est une histoire à raconter, et laissez-vous emporter par la beauté et l’émotion qui se dégagent de mes photos.",
  homeQuote:
    "Mon appareil photo est mon outil de storytelling. En tant que photographe, je voyage à travers les événements, les entreprises et les visages pour capturer les moments qui inspirent et qui marquent.",
  photographerName: "Mawusse K. Felegnan",
  photographerPhoto: "/photographe.jpg",
  bandTitle: "Retrouvez-nous",
  bandText: "Pour vos projets vidéos, nous sommes aussi disponibles.",
  aboutTitle: "Nos chasseurs d’images",
  aboutHeading: "Mon appareil photo est mon outil de storytelling.",
  aboutText: [
    "En tant que photographe, je voyage à travers les événements, les entreprises et les visages pour capturer les moments qui inspirent et qui marquent.",
    "Découvrez mon univers visuel, où chaque image est une histoire à raconter, et laissez-vous emporter par la beauté et l’émotion qui se dégagent de mes photos.",
  ].join("\n"),
  fieldPhotos: [
    { src: "/equipe-1.jpg", alt: "Photographe au téléobjectif pendant une conférence" },
    { src: "/equipe-2.jpg", alt: "Photographe accrédité à la COP29 de Bakou, en Azerbaïdjan" },
    { src: "/equipe-3.jpg", alt: "Photographe en reportage devant une voiture officielle" },
    { src: "/equipe-4.jpg", alt: "Mawusse K. Felegnan, un genou à terre, en pleine prise de vue" },
    { src: "/equipe-5.jpg", alt: "Photographe casqué sur un chantier" },
    { src: "/equipe-6.jpg", alt: "Photographe en costume filmant un panneau NewDeal" },
  ],
  facebookUrl: "https://www.facebook.com/TheGate09",
  instagramUrl: "https://www.instagram.com/epsigate_photography",
};

/** The strip stays on one row: more photos would be too narrow. */
export const MAX_FIELD_PHOTOS = 8;

interface TextRule {
  label: string;
  maxLength: number;
  /** Left empty, it is not shown on the site */
  optional?: boolean;
  /** Address of a page: https only, never javascript: */
  link?: boolean;
}

export const TEXT_RULES: Readonly<Record<TextKey, TextRule>> = {
  homeTitle: { label: "Grand titre", maxLength: 80 },
  homeIntro: { label: "Texte sous le titre", maxLength: 500 },
  homeQuote: { label: "Citation du photographe", maxLength: 600 },
  photographerName: { label: "Nom du photographe", maxLength: 100 },
  bandTitle: { label: "Titre du bandeau", maxLength: 80 },
  bandText: { label: "Texte du bandeau", maxLength: 300, optional: true },
  aboutTitle: { label: "Titre de la page", maxLength: 80 },
  aboutHeading: { label: "Phrase mise en avant", maxLength: 200 },
  aboutText: { label: "Texte", maxLength: 3000 },
  facebookUrl: { label: "Lien Facebook", maxLength: 300, optional: true, link: true },
  instagramUrl: { label: "Lien Instagram", maxLength: 300, optional: true, link: true },
};
