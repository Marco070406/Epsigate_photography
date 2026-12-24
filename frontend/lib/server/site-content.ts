/**
 * site-content.ts — What the public pages show, read from the database.
 *
 * The pages are cached; every admin write expires the matching cache tag (see
 * invalidate() in cache.ts), so the next visit gets a page with the new content.
 */
import { DEFAULT_PORTFOLIO } from "@/lib/portfolio-data";
import { DEFAULT_CLIENTS, DEFAULT_SERVICES, DEFAULT_SETTINGS, isPhoneComplete } from "@/lib/site-data";
import type { ClientLogo, PortfolioItem, ServiceItem } from "@/lib/types";
import { DEFAULT_SITE_TEXTS, type SiteTexts } from "@/lib/site-texts";
import { cachedClients, cachedPortfolio, cachedServices, cachedSettings, cachedTexts } from "./cache";
import { getClients } from "./clients";
import { getPortfolio, getServices, getSiteSettings } from "./db";
import { getSiteTexts } from "./texts";

export type PublicSettings = typeof DEFAULT_SETTINGS;

const { DATABASE_URL, POSTGRES_URL, DB_HOST, DB_NAME } = process.env;
const hasDatabase = Boolean(DATABASE_URL || POSTGRES_URL || DB_HOST || DB_NAME);
const isBuild = process.env.NEXT_PHASE === "phase-production-build";

/**
 * The build reads the database directly, as its data cache may date from an older
 * build, and uses the default content if it cannot. Once online, a failed read
 * throws: Next then keeps showing the last good page and tries again later.
 */
async function read<T>(cached: () => Promise<T>, direct: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasDatabase) return fallback;
  if (!isBuild) return cached();
  try {
    return await direct();
  } catch (err) {
    console.error("Database unavailable during the build, default content used:", err);
    return fallback;
  }
}

export const sitePortfolio = (): Promise<PortfolioItem[]> =>
  read(cachedPortfolio, getPortfolio, DEFAULT_PORTFOLIO);

export const siteServices = (): Promise<ServiceItem[]> =>
  read(cachedServices, getServices, DEFAULT_SERVICES);

export const siteClients = (): Promise<ClientLogo[]> => read(cachedClients, getClients, DEFAULT_CLIENTS);

export const siteTexts = (): Promise<SiteTexts> => read(cachedTexts, getSiteTexts, DEFAULT_SITE_TEXTS);

export async function siteSettings(): Promise<PublicSettings> {
  const settings = { ...DEFAULT_SETTINGS, ...(await read<Partial<PublicSettings>>(cachedSettings, getSiteSettings, DEFAULT_SETTINGS)) };
  // Without a usable WhatsApp number, the buttons open the studio's phone number
  return isPhoneComplete(settings.whatsapp) ? settings : { ...settings, whatsapp: settings.phone };
}
