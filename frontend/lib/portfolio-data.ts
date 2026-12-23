import type { PortfolioItem } from "@/lib/types";

/**
 * Photos taken from the studio's two PDF portfolios, and only from them
 * (files in /public). `oldTitles`/`oldSrcs` identify rows still holding older
 * seed values, which the migration updates (see lib/server/content.ts).
 */
export const PORTFOLIO_ITEMS = [
  { src: "/diplomes.jpg", category: "Commercial", title: "Jeunes diplômés", description: "Campagne pour une école supérieure d'informatique et de gestion.", featured: true },
  { src: "/crepuscule.jpg", category: "Mode", title: "Au crépuscule", description: "Séance modèle en bord de mer, à la tombée du jour.", featured: true },
  { src: "/enfants-cortege.jpg", category: "Mariage", title: "Le cortège", description: "Les enfants d'honneur en pleine course, sous un grand ciel bleu.", featured: true },
  { src: "/tradi-bleu.jpg", category: "Portrait", title: "Coiffe bleue", description: "Portrait traditionnel sur fond terre cuite.", featured: false },
  { src: "/fete-rue.jpg", category: "Événementiel", title: "Fête dans la rue", description: "Tambours et danseuses au bord de l'avenue.", featured: false },
  { src: "/collier-ambre.jpg", category: "Portrait", title: "Collier d'ambre", description: "Portrait au collier jaune et au tissu imprimé.", featured: false },
  { src: "/duo-podium.jpg", category: "Mode", title: "Duo sur le podium", description: "Défilé en wax aux Awunyo Awards.", featured: false },
  { src: "/table-fete.jpg", category: "Événementiel", title: "La table de fête", description: "Longue table dressée sous une lumière violette.", featured: false },
  { src: "/avocat.jpg", category: "Portrait", title: "Portrait d'un homme de loi", description: "La force tranquille et la discipline d'un homme de loi.", featured: false },
  { src: "/burger.jpg", category: "Commercial", title: "Burger et frites", description: "Photo culinaire pour la carte d'un restaurant.", featured: false },
  { src: "/saut-tresses.jpg", category: "Mode", title: "Tresses au vent", description: "Séance en pleine nature, tresses en mouvement.", featured: false },
  { src: "/panier-fruits.jpg", category: "Studio", title: "Le panier de fruits", description: "Mise en scène en studio, pagne rouge sur fond noir.", featured: false },
  { src: "/ballet-scene.jpg", category: "Événementiel", title: "Ballet sur scène", description: "Danseuses en tenue colorée pendant un spectacle.", featured: false },
  { src: "/barman.jpg", category: "Commercial", title: "Derrière le bar", description: "Un barman au shaker, pour la communication d'un bar.", featured: false },
  { src: "/tradi-blanc.jpg", category: "Portrait", title: "Tenue blanche", description: "Élégance et héritage, coiffe et tenue blanches.", featured: false },
  { src: "/gateau-anniversaire.jpg", category: "Événementiel", title: "Quarante ans", description: "Gâteau d'anniversaire bleu et or.", featured: false },
  { src: "/piscine.jpg", category: "Mode", title: "Au bord de la piscine", description: "Longue jupe caramel et haut en wax.", featured: false },
  { src: "/trois-hommes.jpg", category: "Studio", title: "Scène de village", description: "Mise en scène sous une lumière cuivrée.", featured: false },
  { src: "/arbre-solitaire.jpg", category: "Studio", title: "L'arbre solitaire", description: "Un arbre immense sous un ciel bleu profond.", featured: false },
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
  { src: "/mariee-voile.jpg", oldSrcs: ["/wedding.jpg", "/wedding-2.jpg"], oldTitles: ["Valse Nocturne & Féerie"], category: "Mariage", title: "La mariée et son voile", description: "La mariée sous un arbre centenaire, décor en noir et blanc. Oshakati, Namibie, mai 2022.", featured: false },
  { src: "/togo-independance.jpg", category: "Événementiel", title: "Fête de l'indépendance", description: "Hommage au Togo, drapeau au vent et tenue rouge et blanche.", featured: false },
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

/** Photos that are not in the PDF portfolios: the migration takes them off the site. */
export const REMOVED_PHOTOS = [
  "/about-photographer.jpg",
  "/beaute-noir-blanc.jpg",
  "/commercial.jpg",
  "/concert-chorale.jpg",
  "/defile-mode.jpg",
  "/event.jpg",
  "/fashion.jpg",
  "/fashion-2.jpg",
  "/fimo-haute-couture.jpg",
  "/hero-studio.jpg",
  "/portrait-corporate.jpg",
  "/portrait-costume.jpg",
  "/portrait-noir-blanc.jpg",
  "/portrait-wax.jpg",
  "/portrait.jpg",
] as const;

/** Width / height of the photos in /public: the gallery reserves their exact space. */
const PHOTO_RATIOS: Record<string, number> = {
  "/arbre-solitaire.jpg": 1.394,
  "/avocat.jpg": 0.800,
  "/ballet-scene.jpg": 0.789,
  "/barman.jpg": 1.597,
  "/burger.jpg": 1.505,
  "/collier-ambre.jpg": 0.780,
  "/crepuscule.jpg": 0.803,
  "/diplomes.jpg": 1.537,
  "/duo-podium.jpg": 1.452,
  "/enfants-cortege.jpg": 1.349,
  "/fete-rue.jpg": 1.484,
  "/gateau-anniversaire.jpg": 1.514,
  "/panier-fruits.jpg": 1.352,
  "/piscine.jpg": 0.669,
  "/saut-tresses.jpg": 1.280,
  "/table-fete.jpg": 1.511,
  "/tradi-blanc.jpg": 0.797,
  "/tradi-bleu.jpg": 0.810,
  "/trois-hommes.jpg": 1.285,
  "/argile.jpg": 0.744,
  "/chanteur.jpg": 1.560,
  "/cocktail.jpg": 0.744,
  "/coiffe-doree.jpg": 0.741,
  "/concert-scene.jpg": 0.801,
  "/danse-rouge.jpg": 0.986,
  "/defile-raye.jpg": 0.602,
  "/foulard.jpg": 0.823,
  "/four-pizza.jpg": 1.613,
  "/jarres.jpg": 0.765,
  "/portrait-afro.jpg": 0.745,
  "/portrait-executif.jpg": 0.828,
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
