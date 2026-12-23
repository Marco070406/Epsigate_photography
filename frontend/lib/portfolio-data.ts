import type { PortfolioItem } from "@/lib/types";

/**
 * Real photos from the studio's portfolios, Instagram and Google Maps listing
 * (files in /public). `oldTitles`/`oldSrcs` identify rows still holding older
 * seed values, which the migration updates (see lib/server/content.ts).
 */
export const PORTFOLIO_ITEMS = [
  { src: "/mariage-oshakati.jpg", oldSrcs: ["/wedding.jpg"], oldTitles: ["Mariage au Domaine des Étoiles"], category: "Mariage", title: "Mariage à Oshakati", description: "Portrait des mariés sous les arbres. Oshakati, Namibie, mai 2022.", featured: true },
  { src: "/coiffe-doree.jpg", category: "Portrait", title: "Coiffe dorée", description: "Tenue de cérémonie rouge et or, foulard noué en couronne.", featured: true },
  { src: "/concert-scene.jpg", category: "Événementiel", title: "Sur scène", description: "Concert en direct, chemise rayée et lumières violettes.", featured: true },
  { src: "/robe-wax.jpg", category: "Mode", title: "Robe wax en studio", description: "Séance modèle, robe longue en wax bleu et orange sur fond sombre.", featured: false },
  { src: "/defile-raye.jpg", category: "Mode", title: "Soirée de la mode", description: "Création rayée et chapeau assorti sur le podium.", featured: false },
  { src: "/jarres.jpg", category: "Commercial", title: "La fontaine aux jarres", description: "Jarres peintes et eau figée en plein vol, sous un ciel bleu.", featured: false },
  { src: "/portrait-afro.jpg", category: "Portrait", title: "Un baiser au vent", description: "Portrait beauté sur fond rose, lumière franche.", featured: false },
  { src: "/danse-rouge.jpg", category: "Studio", title: "Danse en trois temps", description: "Trois poses d'un danseur réunies dans une seule image.", featured: false },
  { src: "/chanteur.jpg", category: "Événementiel", title: "Voix dans la fumée", description: "Chanteur au micro, éclairage de scène à contre-jour.", featured: false },
  { src: "/cocktail.jpg", category: "Commercial", title: "Cocktail au comptoir", description: "Photo de boisson pour la carte d'un bar.", featured: false },
  { src: "/reine-podium.jpg", category: "Mode", title: "Reine du podium", description: "Robe sirène et cape de tulle aux Awunyo Awards.", featured: false },
  { src: "/argile.jpg", category: "Événementiel", title: "Culture et tradition", description: "Porteur de jarre, corps couvert d'argile, lors d'une cérémonie.", featured: false },
  { src: "/portrait-executif.jpg", category: "Portrait", title: "Portrait exécutif", description: "Réalisé pour un professeur d'université, sur fond terre cuite.", featured: false },
  { src: "/four-pizza.jpg", category: "Commercial", title: "Au feu de bois", description: "Photo culinaire pour un restaurant, à la seule lumière du four.", featured: false },
  { src: "/tradi-pourpre.jpg", category: "Portrait", title: "Tenue traditionnelle", description: "Prestance et héritage : boubou pourpre et coiffe assortie.", featured: false },
  { src: "/foulard.jpg", category: "Portrait", title: "Foulard aux trois couleurs", description: "Portrait en extérieur, à la tombée du jour.", featured: false },
  { src: "/signature-partenariat.jpg", category: "Événementiel", title: "Signature de partenariat", description: "Reportage d'un événement d'entreprise à Lomé.", featured: false },
  { src: "/fashion.jpg", oldTitles: ["Collection Soie & Pourpre"], category: "Mode", title: "Veste moutarde", description: "Portrait mode en studio, veste jaune moutarde sur fond noir.", featured: true },
  { src: "/portrait.jpg", oldTitles: ["Portrait Dirigeante d'Entreprise"], category: "Portrait", title: "Portrait fleuri", description: "Maquillage vert vif et couronne de fleurs sur fond émeraude.", featured: true },
  { src: "/event.jpg", oldTitles: ["Gala Prestige Lomé 2024"], category: "Événementiel", title: "Gala des Entrepreneurs", description: "Prise de parole lors de la grande rencontre annuelle des entrepreneurs à Lomé.", featured: false },
  { src: "/commercial.jpg", oldTitles: ["Flacon Aurora — Eau de Parfum", "Flacon Aurora - Eau de Parfum"], category: "Commercial", title: "Artisanat togolais", description: "Poteries et objets d'art mis en valeur pour une présentation produit.", featured: false },
  { src: "/hero-studio.jpg", oldTitles: ["Plateau Technique & Scénographie"], category: "Studio", title: "Drapés colorés en studio", description: "Mise en scène sur drapés rouge, jaune et bleu, en lumière douce.", featured: false },
  { src: "/about-photographer.jpg", oldTitles: ["Reportage en Coulisses", "Laboratoire de Retouche Numérique"], category: "Studio", title: "Dans les coulisses", description: "L'équipe Epsigate en reportage, appareil en main, au Lac Easter Show.", featured: false },
  { src: "/mariee-voile.jpg", oldSrcs: ["/wedding.jpg", "/wedding-2.jpg"], oldTitles: ["Valse Nocturne & Féerie"], category: "Mariage", title: "La mariée et son voile", description: "La mariée sous un arbre centenaire, décor en noir et blanc. Oshakati, Namibie, mai 2022.", featured: false },
  { src: "/fashion-2.jpg", oldSrcs: ["/fashion.jpg"], oldTitles: ["Campagne Hivernal Haute Joaillerie"], category: "Mode", title: "Costume orange", description: "Look audacieux sur fond rose, lunettes et veste croisée.", featured: false },
  { src: "/portrait-wax.jpg", category: "Portrait", title: "Sourire en wax", description: "Portrait studio en tenue wax sur fond turquoise.", featured: true },
  { src: "/beaute-noir-blanc.jpg", category: "Portrait", title: "Beauté en noir et blanc", description: "Gros plan, bijoux argentés et contraste profond.", featured: false },
  { src: "/portrait-noir-blanc.jpg", category: "Portrait", title: "Regard en noir et blanc", description: "Portrait intimiste, lumière douce et grain fin.", featured: false },
  { src: "/portrait-costume.jpg", category: "Portrait", title: "Costume bordeaux", description: "Portrait en costume trois pièces sur fond chaud.", featured: false },
  { src: "/portrait-corporate.jpg", category: "Portrait", title: "Portrait corporate", description: "Portrait professionnel pour la communication d'entreprise.", featured: false },
  { src: "/togo-independance.jpg", category: "Événementiel", title: "Fête de l'indépendance", description: "Hommage au Togo, drapeau au vent et tenue rouge et blanche.", featured: false },
  { src: "/concert-chorale.jpg", category: "Événementiel", title: "Concert annuel de la chorale SPJE", description: "Émotion et ferveur sur scène lors du concert annuel.", featured: false },
  { src: "/fimo-haute-couture.jpg", category: "Mode", title: "FIMO 228, Semaine de la haute couture", description: "Tenue d'exception au Festival international de la mode au Togo.", featured: false },
  { src: "/defile-mode.jpg", category: "Mode", title: "Soirée mode & style", description: "Costume brodé sur le podium d'une soirée de mode à Lomé.", featured: false },
] as const;

/** In the order of the database, so the gallery does not move when it answers. */
export const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  ...PORTFOLIO_ITEMS.filter((item) => !("oldTitles" in item)),
  ...PORTFOLIO_ITEMS.filter((item) => "oldTitles" in item),
].map(
  ({ src, title, category, description, featured }, index) => ({
    id: index + 1, src, title, category, description, featured,
  })
);

/** Width / height of the photos in /public: the gallery reserves their exact space. */
const PHOTO_RATIOS: Record<string, number> = {
  "/about-photographer.jpg": 0.563,
  "/argile.jpg": 0.744,
  "/beaute-noir-blanc.jpg": 1.500,
  "/chanteur.jpg": 1.560,
  "/cocktail.jpg": 0.744,
  "/coiffe-doree.jpg": 0.741,
  "/commercial.jpg": 0.964,
  "/concert-chorale.jpg": 1.500,
  "/concert-scene.jpg": 0.801,
  "/danse-rouge.jpg": 0.986,
  "/defile-mode.jpg": 0.563,
  "/defile-raye.jpg": 0.602,
  "/event.jpg": 1.509,
  "/fashion-2.jpg": 0.800,
  "/fashion.jpg": 0.800,
  "/fimo-haute-couture.jpg": 0.563,
  "/foulard.jpg": 0.823,
  "/four-pizza.jpg": 1.613,
  "/hero-studio.jpg": 0.800,
  "/jarres.jpg": 0.765,
  "/portrait-afro.jpg": 0.745,
  "/portrait-corporate.jpg": 0.800,
  "/portrait-costume.jpg": 0.800,
  "/portrait-executif.jpg": 0.828,
  "/portrait-noir-blanc.jpg": 0.800,
  "/portrait-wax.jpg": 0.800,
  "/portrait.jpg": 1.509,
  "/reine-podium.jpg": 1.018,
  "/robe-wax.jpg": 0.763,
  "/signature-partenariat.jpg": 1.506,
  "/togo-independance.jpg": 1.000,
  "/tradi-pourpre.jpg": 0.831,
  "/mariee-voile.jpg": 1.462,
  "/mariage-oshakati.jpg": 0.819,
};

const DEFAULT_RATIO = 0.8;

export function photoRatio(src: string): number {
  return PHOTO_RATIOS[src] ?? DEFAULT_RATIO;
}
