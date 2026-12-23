/**
 * content.ts — Content updates applied to existing databases (see migrate.ts).
 *
 * Each statement is idempotent and only touches rows that still hold the
 * original seed values, so anything edited in the admin is left alone.
 */

import { PORTFOLIO_ITEMS, REMOVED_PHOTOS } from "@/lib/portfolio-data";

/** Bump when CONTENT_SQL changes: migrate.ts re-runs the migration once per version. */
export const CONTENT_VERSION = "content-2026-12-portfolio-pdf-3";

/** Studio details from its Google Maps listing. */
export const STUDIO_PHONE = "+228 90 78 29 22";
export const STUDIO_ADDRESS = "Djidjolé, à côté de l'école des sourds, Lomé, Togo";
/** From the studio's PDF portfolio. */
export const STUDIO_EMAIL = "epsigatephotography@gmail.com";
const SEED_PHONE = "+228 90 00 00 00 / +228 22 21 00 00";
const SEED_WHATSAPP = "+228 90 00 00 00";
const SEED_EMAIL = "contact@epsigate-photography.com";
const SEED_ADDRESS = "Boulevard du 13 Janvier, Quartier Administratif, Lomé, Togo";

const sql = (value: string | boolean): string =>
  typeof value === "boolean" ? String(value) : `'${value.replace(/'/g, "''")}'`;

const sqlList = (values: readonly string[]): string => values.map(sql).join(", ");

/** Stock photos replaced by the studio's own (new names: browsers kept the old ones cached). */
const RENAMED_IMAGES = [
  ["/wedding.jpg", "/mariage-oshakati.jpg"],
  ["/wedding-2.jpg", "/mariee-voile.jpg"],
] as const;

/** Service photos that were not in the PDF portfolios. */
const REPLACED_SERVICE_IMAGES = [
  ["/hero-studio.jpg", "/danse-rouge.jpg"],
  ["/fashion.jpg", "/robe-wax.jpg"],
  ["/portrait.jpg", "/avocat.jpg"],
  ["/event.jpg", "/signature-partenariat.jpg"],
  ["/commercial.jpg", "/cocktail.jpg"],
  ["/about-photographer.jpg", "/mariee-voile.jpg"],
] as const;

function portfolioStatement(item: (typeof PORTFOLIO_ITEMS)[number]): string {
  // Seed rows: matched on their original image and title (older databases had other images)
  if ("oldTitles" in item) {
    const srcs = [item.src, ...("oldSrcs" in item ? item.oldSrcs : [])];
    return `UPDATE portfolio SET src = ${sql(item.src)}, title = ${sql(item.title)}, description = ${sql(item.description)}
  WHERE src IN (${sqlList(srcs)}) AND title IN (${sqlList(item.oldTitles)});`;
  }
  return `INSERT INTO portfolio (title, category, src, description, featured)
  SELECT ${sql(item.title)}, ${sql(item.category)}, ${sql(item.src)}, ${sql(item.description)}, ${sql(item.featured)}
  WHERE NOT EXISTS (SELECT 1 FROM portfolio WHERE src = ${sql(item.src)});`;
}

export const CONTENT_SQL = [
  ...PORTFOLIO_ITEMS.map(portfolioStatement),
  ...RENAMED_IMAGES.flatMap(([from, to]) => [
    `UPDATE portfolio SET src = ${sql(to)} WHERE src = ${sql(from)};`,
    `UPDATE services SET image = ${sql(to)} WHERE image = ${sql(from)};`,
  ]),
  `DELETE FROM portfolio WHERE src IN (${sqlList(REMOVED_PHOTOS)});`,
  ...REPLACED_SERVICE_IMAGES.map(
    ([from, to]) => `UPDATE services SET image = ${sql(to)} WHERE image = ${sql(from)};`
  ),
  `UPDATE settings SET phone = ${sql(STUDIO_PHONE)} WHERE phone = ${sql(SEED_PHONE)};`,
  `UPDATE settings SET whatsapp = ${sql(STUDIO_PHONE)} WHERE whatsapp = ${sql(SEED_WHATSAPP)};`,
  `UPDATE settings SET email = ${sql(STUDIO_EMAIL)} WHERE email = ${sql(SEED_EMAIL)};`,
  `UPDATE settings SET address = ${sql(STUDIO_ADDRESS)} WHERE address = ${sql(SEED_ADDRESS)};`,
].join("\n");
