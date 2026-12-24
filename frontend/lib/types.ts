// Shared TypeScript types for Epsigate Photography

/** Chapter titles of the studio's PDF portfolios (stored in the database). */
export const PORTFOLIO_CATEGORIES = [
  "Mariage",
  "Portrait",
  "Séance photo / Model",
  "Soirée de la mode",
  "Événements",
  "Commercial",
  "Tradi photos",
  "Nature photos",
  "Nature morte",
] as const;

/** "Tous" is only a filter of the gallery. */
export type Category = "Tous" | (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: number;
  title: string;
  category: Category;
  src: string;
  description: string;
  featured?: boolean;
  createdAt?: string;
}

export type MessageStatus = "nouveau" | "traité" | "archivé";

export interface MessageItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  purpose: string;
  service: string;
  date?: string;
  /** "HH:MM" */
  time?: string;
  message: string;
  status: MessageStatus;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  image: string;
  description: string;
  advantages: string[];
  price: string;
  createdAt?: string;
}

/** Logo of the strip on the home page. */
export interface ClientLogo {
  id: number;
  name: string;
  src: string;
  /** Display size: every logo covers about the same area */
  width: number;
  height: number;
}

export interface SiteSettings {
  studioName: string;
  tagline: string;
  address: string;
  zone: string;
  phone: string;
  whatsapp: string;
  email: string;
  weekdayHours: string;
  saturdayHours: string;
  responseDelay: string;
  heroHeadline: string;
  heroSubtitle: string;
  aboutStory: string;
  mapEmbedUrl?: string;
  googleMapsLink?: string;
}

export interface SiteStats {
  monthlyVisits: number;
  totalQuotes: number;
  responseRatePercent: number;
  activeProjects: number;
  trafficHistory: { month: string; visits: number; inquiries: number }[];
  categoryBreakdown: { category: string; count: number }[];
}
