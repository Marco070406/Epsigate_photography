import type { PortfolioItem } from "@/lib/types";

/**
 * Photos taken from the studio's two PDF portfolios, and only from them
 * (files in /public), with the words of the PDFs: chapter titles and texts.
 * `alt` describes the photo to screen readers; it was its title before, so with
 * `oldTitles`/`oldSrcs` it identifies the rows the migration updates
 * (see lib/server/content.ts).
 */
export const PORTFOLIO_ITEMS = [
  { src: "/diplomes.jpg", alt: "Jeunes diplômés", category: "Commercial", title: "Publicité", description: "Portrait réalisé pour les égéries d'une école supérieure d'informatique et de gestion. Cette image dégage une atmosphère de fierté, de réussite et de célébration des accomplissements des étudiants.", featured: true },
  { src: "/crepuscule.jpg", alt: "Au crépuscule", category: "Nature photos", title: "Nature photos", description: "", featured: true },
  { src: "/enfants-cortege.jpg", alt: "Le cortège", category: "Mariage", title: "Mariage", description: "", featured: true },
  { src: "/tradi-bleu.jpg", alt: "Coiffe bleue", category: "Tradi photos", title: "Tradi photos", description: "Portrait traditionnel d'un homme d'influence, symbole de prestance et de fierté africaine. Une ode à l'élégance, aux racines et à l'héritage culturel.", featured: false },
  { src: "/fete-rue.jpg", alt: "Fête dans la rue", category: "Événements", title: "Culture / Tradition", description: "", featured: false },
  { src: "/collier-ambre.jpg", alt: "Collier d'ambre", category: "Portrait", title: "Portrait", description: "", featured: false },
  { src: "/duo-podium.jpg", alt: "Duo sur le podium", category: "Soirée de la mode", title: "Soirée de la mode", description: "Chaque défilé est une aventure qui lui permet de se reconnecter et de transmettre la beauté des cultures africaines à travers ses démarches.", featured: false },
  { src: "/table-fete.jpg", alt: "La table de fête", category: "Événements", title: "Anniversaire", description: "", featured: false },
  { src: "/avocat.jpg", alt: "Portrait d'un homme de loi", category: "Portrait", title: "Corporate photo", description: "Derrière chaque plaidoirie, il y a une présence, une prestance. Ce portrait met en lumière la force tranquille et la discipline d'un homme de loi.", featured: false },
  { src: "/burger.jpg", alt: "Burger et frites", category: "Commercial", title: "Commercial", description: "", featured: false },
  { src: "/saut-tresses.jpg", alt: "Tresses au vent", category: "Nature photos", title: "Nature photos", description: "", featured: false },
  { src: "/panier-fruits.jpg", alt: "Le panier de fruits", category: "Portrait", title: "Portrait", description: "", featured: false },
  { src: "/ballet-scene.jpg", alt: "Ballet sur scène", category: "Événements", title: "Concert", description: "", featured: false },
  { src: "/barman.jpg", alt: "Derrière le bar", category: "Commercial", title: "Commercial", description: "", featured: false },
  { src: "/tradi-blanc.jpg", alt: "Tenue blanche", category: "Tradi photos", title: "Tradi photos", description: "Portrait traditionnel d'un homme d'influence, symbole de prestance et de fierté africaine. Une ode à l'élégance, aux racines et à l'héritage culturel.", featured: false },
  { src: "/gateau-anniversaire.jpg", alt: "Quarante ans", category: "Événements", title: "Anniversaire", description: "", featured: false },
  { src: "/piscine.jpg", alt: "Au bord de la piscine", category: "Nature photos", title: "Nature photos", description: "", featured: false },
  { src: "/trois-hommes.jpg", alt: "Scène de village", category: "Portrait", title: "Portrait", description: "", featured: false },
  { src: "/arbre-solitaire.jpg", alt: "L'arbre solitaire", category: "Nature photos", title: "Nature photos", description: "", featured: false },
  { src: "/mariage-oshakati.jpg", oldSrcs: ["/wedding.jpg"], oldTitles: ["Mariage au Domaine des Étoiles"], alt: "Mariage à Oshakati", category: "Mariage", title: "Mariage", description: "Oshakati, Namibie, 12 mai 2022", featured: true },
  { src: "/coiffe-doree.jpg", alt: "Coiffe dorée", category: "Séance photo / Model", title: "Séance photo / Model", description: "", featured: true },
  { src: "/concert-scene.jpg", alt: "Sur scène", category: "Événements", title: "Concert", description: "", featured: true },
  { src: "/robe-wax.jpg", alt: "Robe wax en studio", category: "Séance photo / Model", title: "Séance photo / Model", description: "", featured: false },
  { src: "/defile-raye.jpg", alt: "Soirée de la mode", category: "Soirée de la mode", title: "Soirée de la mode", description: "Chaque défilé est une aventure qui lui permet de se reconnecter et de transmettre la beauté des cultures africaines à travers ses démarches.", featured: false },
  { src: "/jarres.jpg", alt: "La fontaine aux jarres", category: "Nature morte", title: "Nature morte", description: "", featured: false },
  { src: "/portrait-afro.jpg", alt: "Un baiser au vent", category: "Portrait", title: "Portrait", description: "", featured: false },
  { src: "/danse-rouge.jpg", alt: "Danse en trois temps", category: "Portrait", title: "Portrait", description: "", featured: false },
  { src: "/chanteur.jpg", alt: "Voix dans la fumée", category: "Événements", title: "Concert", description: "", featured: false },
  { src: "/cocktail.jpg", alt: "Cocktail au comptoir", category: "Commercial", title: "Commercial", description: "", featured: false },
  { src: "/reine-podium.jpg", alt: "Reine du podium", category: "Séance photo / Model", title: "Séance photo / Model", description: "", featured: false },
  { src: "/argile.jpg", alt: "Culture et tradition", category: "Événements", title: "Culture / Tradition", description: "", featured: false },
  { src: "/portrait-executif.jpg", alt: "Portrait exécutif", category: "Portrait", title: "Photo professionnelle", description: "Portrait exécutif réalisé pour un professeur d'université. Un éclairage soigné et une posture affirmée pour refléter la confiance et la crédibilité indispensables à son domaine.", featured: false },
  { src: "/four-pizza.jpg", alt: "Au feu de bois", category: "Commercial", title: "Commercial", description: "", featured: false },
  { src: "/tradi-pourpre.jpg", alt: "Tenue traditionnelle", category: "Tradi photos", title: "Tradi photos", description: "Portrait traditionnel d'un homme d'influence, symbole de prestance et de fierté africaine. Une ode à l'élégance, aux racines et à l'héritage culturel.", featured: false },
  { src: "/foulard.jpg", alt: "Foulard aux trois couleurs", category: "Nature photos", title: "Nature photos", description: "", featured: false },
  { src: "/signature-partenariat.jpg", alt: "Signature de partenariat", category: "Événements", title: "Événements corporate", description: "", featured: false },
  { src: "/mariee-voile.jpg", oldSrcs: ["/wedding.jpg", "/wedding-2.jpg"], oldTitles: ["Valse Nocturne & Féerie"], alt: "La mariée et son voile", category: "Mariage", title: "Mariage", description: "", featured: false },
  { src: "/togo-independance.jpg", alt: "Fête de l'indépendance", category: "Nature photos", title: "Nature photos", description: "", featured: false },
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

/** What the photo shows; its title (often a chapter name) for photos added in the admin. */
export function photoAlt({ src, title }: Pick<PortfolioItem, "src" | "title">): string {
  return PORTFOLIO_ITEMS.find((item) => item.src === src)?.alt ?? title;
}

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
