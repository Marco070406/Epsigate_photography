/**
 * content.ts — Content updates applied to existing databases (see migrate.ts).
 *
 * Each statement is idempotent and only touches rows that still hold the
 * original seed values, so anything edited in the admin is left alone.
 */

import { PORTFOLIO_ITEMS, REMOVED_PHOTOS } from "@/lib/portfolio-data";
import { MORE_PORTFOLIO_ITEMS } from "@/lib/portfolio-more";
import { photoText } from "@/lib/portfolio-texts";
import { DEFAULT_CLIENTS, DEFAULT_SERVICES } from "@/lib/site-data";
import { PORTFOLIO_CATEGORIES } from "@/lib/types";

/** Bump when CONTENT_SQL changes: migrate.ts re-runs the migration once per version. */
export const CONTENT_VERSION = "content-2026-12-pages-10";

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

/** Categories before the site took the chapter titles of the PDFs. */
const RENAMED_CATEGORIES = [
  ["Mode", "Soirée de la mode"],
  ["Événementiel", "Événements"],
  ["Studio", "Séance photo / Model"],
] as const;

/** Service titles before the words of the PDFs: a title edited in the admin is left alone. */
const OLD_SERVICE_TITLES: Record<string, string> = {
  "shooting-studio": "Shooting Photo (Studio & Extérieur)",
  mariage: "Photographie de Mariage",
  mode: "Photographie de Mode & Lookbook",
  portrait: "Portrait Professionnel & Corporate",
  evenementiel: "Couverture Événementielle",
  commercial: "Photographie Produit & Commerciale",
  retouche: "Retouche & Traitement d'Images",
};

/** Text of the seed for the only service whose title did not change since. */
const SEED_RETOUCHE_TEXT = "Un service dédié de retouche éditoriale, étalonnage couleur cinéma.";

/** Skips photos already listed, and those the studio took off the site in the admin. */
const isWanted = (src: string): string =>
  `NOT EXISTS (SELECT 1 FROM portfolio WHERE src = ${sql(src)})
    AND NOT EXISTS (SELECT 1 FROM removed_photos WHERE src = ${sql(src)})`;

function insertStatement(item: (typeof PORTFOLIO_ITEMS)[number]): string {
  return `INSERT INTO portfolio (title, category, src, description, featured)
  SELECT ${sql(item.title)}, ${sql(item.category)}, ${sql(item.src)}, ${sql(item.description)}, ${sql(item.featured)}
  WHERE ${isWanted(item.src)};`;
}

function portfolioStatements(item: (typeof PORTFOLIO_ITEMS)[number]): string[] {
  const isSeed = "oldTitles" in item;
  const srcs = [item.src, ...("oldSrcs" in item ? item.oldSrcs : [])];
  // A photo that already has its final title is left alone, with its description
  const titles = [item.alt, ...(isSeed ? item.oldTitles : [])].filter((title) => title !== photoText(item).title);
  if (titles.length === 0) return [insertStatement(item)];
  const update = `UPDATE portfolio SET src = ${sql(item.src)}, title = ${sql(item.title)}, category = ${sql(item.category)}, description = ${sql(item.description)}
  WHERE src IN (${sqlList(srcs)}) AND title IN (${sqlList(titles)});`;
  if (isSeed) return [update];
  return [update, insertStatement(item)];
}

/** Titles and descriptions still empty or repeating the category; those written in the admin stay. */
function textStatement(item: (typeof PORTFOLIO_ITEMS)[number] | (typeof MORE_PORTFOLIO_ITEMS)[number]): string {
  const { title, description } = photoText(item);
  return `UPDATE portfolio SET title = ${sql(title)}, description = CASE WHEN COALESCE(description, '') = '' THEN ${sql(description)} ELSE description END
  WHERE src = ${sql(item.src)} AND title = ${sql(item.title)};`;
}

/** The site lists the newest photos first: this date keeps the added ones after the others. */
const ADDED_PHOTOS_DATE = "2020-01-01";

function addedPhotoStatement(item: (typeof MORE_PORTFOLIO_ITEMS)[number]): string {
  return `INSERT INTO portfolio (title, category, src, description, featured, created_at)
  SELECT ${sql(item.title)}, ${sql(item.category)}, ${sql(item.src)}, ${sql(item.description)}, false, ${sql(ADDED_PHOTOS_DATE)}
  WHERE ${isWanted(item.src)};`;
}

/** Members invented when the site was created. Newer databases have no team table. */
const REMOVE_EXAMPLE_TEAM = `DO $$ BEGIN
  IF to_regclass('team') IS NOT NULL THEN
    DELETE FROM team WHERE (id, name) IN (('member-1', 'Éléonore Puget'), ('member-2', 'Alexandre Laurent'), ('member-3', 'Marc Dupont'));
  END IF;
END $$;`;

/** Filled only when created: a logo taken off in the admin never comes back. */
const CREATE_CLIENT_LOGOS = `DO $$ BEGIN
  IF to_regclass('client_logos') IS NULL THEN
    CREATE TABLE client_logos (
      id        SERIAL PRIMARY KEY,
      name      VARCHAR(255) NOT NULL,
      src       TEXT         NOT NULL,
      width     INTEGER      NOT NULL,
      height    INTEGER      NOT NULL,
      position  INTEGER      NOT NULL
    );
    INSERT INTO client_logos (name, src, width, height, position) VALUES
      ${DEFAULT_CLIENTS.map(({ id, name, src, width, height }) => `(${sqlList([name, src])}, ${width}, ${height}, ${id})`).join(",\n      ")};
  END IF;
END $$;`;

export const CONTENT_SQL = [
  CREATE_CLIENT_LOGOS,
  REMOVE_EXAMPLE_TEAM,
  "ALTER TABLE portfolio DROP CONSTRAINT IF EXISTS portfolio_category_check;",
  ...PORTFOLIO_ITEMS.flatMap(portfolioStatements),
  ...RENAMED_CATEGORIES.map(
    ([from, to]) => `UPDATE portfolio SET category = ${sql(to)} WHERE category = ${sql(from)};`
  ),
  `ALTER TABLE portfolio ADD CONSTRAINT portfolio_category_check CHECK (category IN (${sqlList(PORTFOLIO_CATEGORIES)}));`,
  ...MORE_PORTFOLIO_ITEMS.map(addedPhotoStatement),
  ...[...PORTFOLIO_ITEMS, ...MORE_PORTFOLIO_ITEMS].map(textStatement),
  ...RENAMED_IMAGES.flatMap(([from, to]) => [
    `UPDATE portfolio SET src = ${sql(to)} WHERE src = ${sql(from)};`,
    `UPDATE services SET image = ${sql(to)} WHERE image = ${sql(from)};`,
  ]),
  `DELETE FROM portfolio WHERE src IN (${sqlList(REMOVED_PHOTOS)});`,
  ...REPLACED_SERVICE_IMAGES.map(
    ([from, to]) => `UPDATE services SET image = ${sql(to)} WHERE image = ${sql(from)};`
  ),
  // A service whose title never changed cannot be told from one edited in the admin
  ...DEFAULT_SERVICES.filter(({ id, title }) => title !== OLD_SERVICE_TITLES[id]).map(
    ({ id, title, image, description }) =>
      `UPDATE services SET title = ${sql(title)}, image = ${sql(image)}, description = ${sql(description)}
  WHERE id = ${sql(id)} AND title = ${sql(OLD_SERVICE_TITLES[id])};`
  ),
  ...DEFAULT_SERVICES.map(
    ({ id, description }) =>
      `UPDATE services SET description = ${sql(description)} WHERE id = ${sql(id)} AND COALESCE(description, '') IN ('', ${sql(SEED_RETOUCHE_TEXT)});`
  ),
  `UPDATE settings SET phone = ${sql(STUDIO_PHONE)} WHERE phone = ${sql(SEED_PHONE)};`,
  `UPDATE settings SET whatsapp = ${sql(STUDIO_PHONE)} WHERE whatsapp = ${sql(SEED_WHATSAPP)};`,
  `UPDATE settings SET email = ${sql(STUDIO_EMAIL)} WHERE email = ${sql(SEED_EMAIL)};`,
  `UPDATE settings SET address = ${sql(STUDIO_ADDRESS)} WHERE address = ${sql(SEED_ADDRESS)};`,
].join("\n");
