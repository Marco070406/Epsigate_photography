export function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function cleanList(value: unknown): string[] {
  return Array.isArray(value) ? value.map((a) => String(a).trim()).filter(Boolean) : [];
}

/** Address of an image: a file of the site, or one on https. */
export function isImageAddress(src: string): boolean {
  return /^(\/(?!\/)|https:\/\/)\S+$/.test(src);
}

/** Largest display size of a client logo, in CSS pixels (see logoSize in lib/logos.ts). */
const MAX_LOGO_SIDE = 400;

/** Image and display size of a client logo; null when one of them is not usable. */
export function parseLogo(body: Record<string, unknown>): { src: string; width: number; height: number } | null {
  const src = String(body.src ?? "").trim();
  const [width, height] = [Number(body.width), Number(body.height)];
  const isSide = (side: number) => Number.isInteger(side) && side > 0 && side <= MAX_LOGO_SIDE;
  if (!isImageAddress(src) || !isSide(width) || !isSide(height)) return null;
  return { src, width, height };
}
