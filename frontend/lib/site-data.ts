import type { ServiceItem } from "@/lib/types";

/**
 * Content shown before the API answers (and if it is unreachable).
 * The admin's version replaces it as soon as it is loaded.
 */
export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "shooting-studio",
    badge: "Prestation Studio & Plein Air",
    title: "Shooting Photo (Studio & Extérieur)",
    image: "/danse-rouge.jpg",
    description:
      "Une séance sur-mesure conçue pour révéler votre univers. En studio climatisé équipé de modeleurs de lumière professionnels ou en décors extérieurs à Lomé et dans tout le Togo.",
    advantages: [
      "Accompagnement stylistique et pose guidée",
      "Plateau technique professionnel climatisé",
      "Galerie privée sécurisée sous 72h",
      "Tirages d'art haute définition inclus",
    ],
    price: "À partir de 75 000 FCFA",
  },
  {
    id: "mariage",
    badge: "Célébration d'Exception",
    title: "Photographie de Mariage",
    image: "/mariage-oshakati.jpg",
    description:
      "Une couverture complète et discrète de votre journée inoubliable. Des préparatifs matinaux à la soirée de gala, chaque émotion est immortalisée avec poésie et raffinement.",
    advantages: [
      "Séance d'engagement préalable offerte",
      "Reportage complet (Cérémonie civile, religieuse, réception)",
      "Coffret de luxe avec clé USB et tirages",
      "Livre photo artisanal prestige",
    ],
    price: "À partir de 450 000 FCFA",
  },
  {
    id: "mode",
    badge: "Haute Couture & Éditorial",
    title: "Photographie de Mode & Lookbook",
    image: "/robe-wax.jpg",
    description:
      "Sublimez vos collections de pagnes, haute couture, prêt-à-porter et joaillerie. Nous collaborons avec vos stylistes et mannequins pour créer une identité visuelle saisissante.",
    advantages: [
      "Direction artistique et moodboard personnalisés",
      "Formats adaptés pour e-commerce et campagnes print",
      "Gestion de la colorimétrie textile exacte",
      "Cession de droits d'exploitation claire",
    ],
    price: "Sur devis personnalisé",
  },
  {
    id: "portrait",
    badge: "Image de Marque & Personal Branding",
    title: "Portrait Professionnel & Corporate",
    image: "/avocat.jpg",
    description:
      "Donnez une dimension statutaire et humaine à votre communication d'entreprise, profils exécutifs, comités de direction ou trombinoscopes d'équipes à Lomé.",
    advantages: [
      "Mise en confiance rapide et naturelle",
      "Optimisation pour LinkedIn, presse et rapports annuels",
      "Shooting au studio ou directement dans vos locaux",
      "Retouche subtile respectant le naturel",
    ],
    price: "À partir de 45 000 FCFA / pers.",
  },
  {
    id: "evenementiel",
    badge: "Galas & Soirées Prestigieuses",
    title: "Couverture Événementielle",
    image: "/signature-partenariat.jpg",
    description:
      "Immortalisez l'ambiance de vos conférences, sommets internationaux, galas, remises de prix, lancements de produits ou soirées privées au Togo.",
    advantages: [
      "Livraison express pour vos relations presse / réseaux sociaux",
      "Discrétion absolue et élégance en toutes circonstances",
      "Option studio photocall / photocabine haut de gamme",
      "Couverture multi-photographes possible",
    ],
    price: "À partir de 250 000 FCFA / demi-journée",
  },
  {
    id: "commercial",
    badge: "Packshot & Publicité",
    title: "Photographie Produit & Commerciale",
    image: "/cocktail.jpg",
    description:
      "Des visuels percutants pour vos packshots de prestige (cosmétiques, mode, agroalimentaire de luxe, hôtellerie) mettant en valeur matières et textures.",
    advantages: [
      "Éclairage macro haute précision",
      "Détourage transparent et décors d'ambiance 3D/réels",
      "Résolution ultra-haute pour affichage grand format",
      "Déclinaisons réseaux sociaux & marketplace",
    ],
    price: "Sur devis selon volume",
  },
  {
    id: "retouche",
    badge: "Post-Production d'Excellence",
    title: "Retouche & Traitement d'Images",
    image: "/mariee-voile.jpg",
    description:
      "Un service dédié de retouche éditoriale, étalonnage couleur cinéma, compositing avancé et restauration de clichés précieux.",
    advantages: [
      "Retouche de peau High-End par séparation de fréquence",
      "Harmonisation de palettes et Color Grading sur mesure",
      "Nettoyage de fonds et suppression d'imperfections",
      "Export sécurisé calibré pour l'impression fine art",
    ],
    price: "À partir de 15 000 FCFA / image",
  },
];

export const DEFAULT_SETTINGS = {
  studioName: "Epsigate Photography",
  address: "Djidjolé, à côté de l'école des sourds, Lomé, Togo",
  zone: "Lomé, tout le Togo, Afrique de l'Ouest & International",
  phone: "+228 90 78 29 22",
  whatsapp: "+228 90 78 29 22",
  email: "epsigatephotography@gmail.com",
  weekdayHours: "Lundi - Vendredi : 08:30 - 18:30",
  saturdayHours: "Samedi : 09:00 - 18:00 (Shooting sur réservation)",
  responseDelay: "Engagement sous 24h ouvrées maximum",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=6.1844304,1.1966077&z=17&ie=UTF8&iwloc=&output=embed",
  googleMapsLink: "https://maps.app.goo.gl/3oND2H3hZHEffikQ8",
};

export const INSTAGRAM_URL = "https://www.instagram.com/epsigate_photography";

/** References listed in the studio's own portfolio. */
export const CLIENTS = [
  "Présidence de la République togolaise",
  "Coris Bank International",
  "Arise IIP",
  "PIA, Plateforme industrielle d'Adétikopé",
  "Ministère de l'Environnement de Guinée",
  "MIFA",
  "Fondation Josita Kavege",
  "Sustainable Solutions for Africa",
  "Stereo Africa Festival",
  "ANA-Bio Togo",
  "Eco Impact Togo",
  "Moi Jeu Tri",
  "Expressia",
  "IB Togo",
];

/** wa.me only accepts digits. */
export function whatsappUrl(number: string): string {
  return `https://wa.me/${number.replace(/[^0-9]/g, "")}`;
}

export function telUrl(phone: string): string {
  return `tel:${phone.split("/")[0].replace(/[^0-9+]/g, "")}`;
}
