import { resolveImageUrl } from "@/lib/api";
import { telUrl } from "@/lib/site-data";
import type { PublicSettings } from "@/lib/server/site-content";
import type { SiteTexts } from "@/lib/site-texts";

/** Vercel gives the main domain of the site, so this follows a change of domain name. */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || "epsigate-photography.vercel.app";
export const SITE_URL = `https://${productionHost}`;

const DAYS = [
  ["lundi", "Monday"],
  ["mardi", "Tuesday"],
  ["mercredi", "Wednesday"],
  ["jeudi", "Thursday"],
  ["vendredi", "Friday"],
  ["samedi", "Saturday"],
  ["dimanche", "Sunday"],
] as const;

export interface OpeningHours {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

/**
 * Reads hours typed in the admin, such as "Lundi - Vendredi : 08:30 - 18:30".
 * Null when they cannot be read for sure: better no hours than wrong ones.
 */
export function parseOpeningHours(text: string): OpeningHours | null {
  const lower = text.toLowerCase();
  const found = DAYS.map(([french], index) => ({ index, at: lower.indexOf(french) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at);
  const times = [...lower.matchAll(/\b([01]?\d|2[0-3])\s?[h:]\s?([0-5]\d)?/g)].map(
    ([, hour, minutes]) => `${hour.padStart(2, "0")}:${minutes ?? "00"}`
  );
  if (found.length < 1 || found.length > 2 || times.length !== 2 || times[0] >= times[1]) return null;

  const first = found[0].index;
  const last = found.at(-1)!.index;
  const between = found.length === 2 ? lower.slice(found[0].at + DAYS[first][0].length, found[1].at) : "";
  const isRange = /[-–—]|\bau\b|\bà\b/.test(between);
  if (last < first) return null;
  const days = isRange ? DAYS.slice(first, last + 1) : found.map(({ index }) => DAYS[index]);
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days.map(([, english]) => english),
    opens: times[0],
    closes: times[1],
  };
}

/** Coordinates in the address of the embedded map ("…?q=6.18,1.19&…"). */
function parseCoordinates(mapUrl: string) {
  const match = /[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/.exec(mapUrl);
  return match && { "@type": "GeoCoordinates", latitude: Number(match[1]), longitude: Number(match[2]) };
}

/** The studio as Google understands it (schema.org), from the details of the admin. */
export function studioJsonLd(settings: PublicSettings, texts: SiteTexts): Record<string, unknown> {
  const hours = [settings.weekdayHours, settings.saturdayHours].map(parseOpeningHours).filter((day) => day !== null);
  const geo = parseCoordinates(settings.mapEmbedUrl);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#studio`,
    name: settings.studioName,
    description: "Studio de photographie à Lomé, Togo : mariage, portrait, événements, mode et publicité.",
    url: SITE_URL,
    image: new URL(resolveImageUrl(texts.photographerPhoto), SITE_URL).href,
    telephone: telUrl(settings.phone).replace("tel:", ""),
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.replace(/,\s*Lomé(\s*,\s*Togo)?\s*$/i, ""),
      addressLocality: "Lomé",
      addressCountry: "TG",
    },
    ...(geo && { geo }),
    ...(settings.googleMapsLink && { hasMap: settings.googleMapsLink }),
    ...(hours.length > 0 && { openingHoursSpecification: hours }),
    sameAs: [texts.facebookUrl, texts.instagramUrl].filter(Boolean),
  };
}
