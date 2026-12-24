import type { ClientLogo, ServiceItem } from "@/lib/types";

/**
 * Content shown before the API answers (and if it is unreachable).
 * The admin's version replaces it as soon as it is loaded.
 */
export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "shooting-studio",
    badge: "Prestation Studio & Plein Air",
    title: "Séance photo / Model",
    image: "/robe-wax.jpg",
    description:
      "En studio ou en plein air, en solo ou à plusieurs, chaque séance met en valeur votre tenue, votre regard et votre personnalité.",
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
    title: "Mariage",
    image: "/mariage-oshakati.jpg",
    description: "Vivez l'instant présent.",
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
    title: "Soirée de la mode",
    image: "/defile-raye.jpg",
    description:
      "Chaque défilé est une aventure qui lui permet de se reconnecter et de transmettre la beauté des cultures africaines à travers ses démarches.",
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
    title: "Photo professionnelle",
    image: "/portrait-executif.jpg",
    description:
      "Portrait exécutif réalisé pour un professeur d'université. Un éclairage soigné et une posture affirmée pour refléter la confiance et la crédibilité indispensables à son domaine.",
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
    title: "Événements",
    image: "/signature-partenariat.jpg",
    description:
      "Concerts, anniversaires, cérémonies, conférences et fêtes traditionnelles : nous capturons les moments qui inspirent et qui marquent.",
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
    title: "Publicité",
    image: "/diplomes.jpg",
    description:
      "Portrait réalisé pour les égéries d'une école supérieure d'informatique et de gestion. Cette image dégage une atmosphère de fierté, de réussite et de célébration des accomplissements des étudiants.",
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
      "Lumière, couleurs et finitions : vos images sont travaillées avec soin après la prise de vue, pour révéler la beauté et l'émotion qui s'en dégagent.",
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
export const FACEBOOK_URL = "https://www.facebook.com/TheGate09";

/** References listed in the studio's own portfolio: they fill the database, then the admin manages them. */
export const DEFAULT_CLIENTS: ClientLogo[] = [
  { name: "Présidence de la République togolaise", src: "/logos/presidence-togo.webp", width: 79, height: 92 },
  { name: "Coris Bank International", src: "/logos/coris-bank.webp", width: 142, height: 67 },
  { name: "Arise IIP", src: "/logos/arise-iip.webp", width: 158, height: 60 },
  { name: "PIA, Plateforme industrielle d'Adétikopé", src: "/logos/pia.webp", width: 144, height: 66 },
  { name: "Ministère de l'Environnement de Guinée", src: "/logos/environnement-guinee.webp", width: 164, height: 58 },
  { name: "MIFA", src: "/logos/mifa.webp", width: 130, height: 73 },
  { name: "Fondation Josita Kavege", src: "/logos/fondation-josita-kavege.webp", width: 145, height: 65 },
  { name: "Sustainable Solutions for Africa", src: "/logos/sustainable-solutions-africa.webp", width: 164, height: 58 },
  { name: "Stereo Africa Festival", src: "/logos/stereo-africa.webp", width: 131, height: 72 },
  { name: "ANA-Bio Togo", src: "/logos/ana-bio.webp", width: 103, height: 92 },
  { name: "Eco Impact Togo", src: "/logos/eco-impact.webp", width: 79, height: 92 },
  { name: "Moi Jeu Tri", src: "/logos/moi-jeu-tri.webp", width: 183, height: 52 },
  { name: "Expressia", src: "/logos/expressia.webp", width: 113, height: 44 },
  { name: "IB Togo", src: "/logos/ib-togo.webp", width: 137, height: 69 },
  { name: "Cmaïs Concept", src: "/logos/cmais-concept.webp", width: 113, height: 46 },
  { name: "Dom's Restaurant", src: "/logos/doms-restaurant.webp", width: 142, height: 67 },
  { name: "Mother Charity Orphelinat", src: "/logos/mother-charity.webp", width: 89, height: 92 },
].map((client, index) => ({ id: index + 1, ...client }));

/** Togolese numbers have 8 digits, without the country code. */
const MIN_PHONE_DIGITS = 8;

export function isPhoneComplete(number: string): boolean {
  return number.replace(/[^0-9]/g, "").length >= MIN_PHONE_DIGITS;
}

/** wa.me only accepts digits. */
export function whatsappUrl(number: string): string {
  return `https://wa.me/${number.replace(/[^0-9]/g, "")}`;
}

export function telUrl(phone: string): string {
  return `tel:${phone.split("/")[0].replace(/[^0-9+]/g, "")}`;
}
