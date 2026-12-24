/**
 * texts.ts — Texts and photos of the pages. Only what the admin changed is
 * stored, in one JSON row: the rest keeps the words of lib/site-texts.ts.
 */
import {
  DEFAULT_SITE_TEXTS,
  MAX_FIELD_PHOTOS,
  TEXT_RULES,
  type FieldPhoto,
  type SiteTexts,
  type TextKey,
} from "@/lib/site-texts";
import { query, queryOne } from "./database";
import { isImageAddress } from "./validation";

interface TextsRow {
  data: Partial<SiteTexts>;
}

export async function getSiteTexts(): Promise<SiteTexts> {
  const row = await queryOne<TextsRow>("SELECT data FROM site_texts WHERE id = 1");
  return { ...DEFAULT_SITE_TEXTS, ...row?.data };
}

export async function updateSiteTexts(changes: Partial<SiteTexts>): Promise<SiteTexts> {
  const [row] = await query<TextsRow>(
    `INSERT INTO site_texts (id, data) VALUES (1, $1::jsonb)
     ON CONFLICT (id) DO UPDATE SET data = site_texts.data || EXCLUDED.data
     RETURNING data`,
    [JSON.stringify(changes)]
  );
  return { ...DEFAULT_SITE_TEXTS, ...row.data };
}

const MAX_ALT_LENGTH = 255;

function parseText(key: TextKey, value: unknown): string {
  const { label, maxLength, optional, link } = TEXT_RULES[key];
  if (typeof value !== "string") throw new InvalidTexts(`« ${label} » n'est pas valable.`);
  const text = value.replace(/\r\n?/g, "\n").trim();
  if (!text && !optional) throw new InvalidTexts(`« ${label} » ne peut pas être vide.`);
  if (text.length > maxLength) throw new InvalidTexts(`« ${label} » dépasse ${maxLength} caractères.`);
  if (text && link && !/^https:\/\/[^\s/]+\.[^\s]+$/i.test(text)) {
    throw new InvalidTexts(`« ${label} » doit commencer par https://`);
  }
  return text;
}

function parseFieldPhotos(value: unknown): FieldPhoto[] {
  if (!Array.isArray(value)) throw new InvalidTexts("Les photos ne sont pas valables.");
  if (value.length > MAX_FIELD_PHOTOS) throw new InvalidTexts(`${MAX_FIELD_PHOTOS} photos au maximum.`);
  return value.map((photo) => {
    const src = String(photo?.src ?? "").trim();
    if (!isImageAddress(src)) throw new InvalidTexts("Une des photos n'est pas valable.");
    return { src, alt: String(photo?.alt ?? "").trim().slice(0, MAX_ALT_LENGTH) };
  });
}

/** Its message is shown to the admin. */
export class InvalidTexts extends Error {}

/** The known fields of a request, checked; throws InvalidTexts. */
export function parseSiteTexts(body: Record<string, unknown>): Partial<SiteTexts> {
  const keys = (Object.keys(TEXT_RULES) as TextKey[]).filter((key) => body[key] !== undefined);
  const texts: Partial<SiteTexts> = Object.fromEntries(keys.map((key) => [key, parseText(key, body[key])]));
  const photo = body.photographerPhoto;
  if (photo !== undefined && !isImageAddress(String(photo))) throw new InvalidTexts("Choisissez la photo du photographe.");
  return {
    ...texts,
    ...(photo !== undefined && { photographerPhoto: String(photo) }),
    ...(body.fieldPhotos !== undefined && { fieldPhotos: parseFieldPhotos(body.fieldPhotos) }),
  };
}
