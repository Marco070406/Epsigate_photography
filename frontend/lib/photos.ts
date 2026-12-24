import manifest from "@/lib/photo-manifest.json";
import type { PortfolioItem } from "@/lib/types";

export interface PreparedPhoto {
  base: string;
  width: number;
  height: number;
  widths: number[];
  blur: string;
}

/** Photos of /public prepared by scripts/build-photos.mjs, by address. */
export const PREPARED_PHOTOS: Record<string, PreparedPhoto | undefined> = manifest;

const DEFAULT_RATIO = 0.8;
/** Panoramic thumbnails would break the rows of the gallery and leave gaps. */
const MAX_THUMBNAIL_RATIO = 1.8;
/** Below this height (px), a photo blurs in the large rows of the gallery. */
const SMALL_PHOTO_HEIGHT = 420;
const SMALL_PHOTO_WIDTH = 600;
/** Largest enlargement in the viewer before the photo looks blurred. */
const MAX_ENLARGEMENT = 1.6;

/** Width / height of the thumbnail: wider photos are cropped in the grid, whole in the viewer. */
export function thumbnailRatio(src: string): number {
  const photo = PREPARED_PHOTOS[src];
  return photo ? Math.min(photo.width / photo.height, MAX_THUMBNAIL_RATIO) : DEFAULT_RATIO;
}

/** Photos uploaded in the admin are not in the manifest: always shown large. */
export function isSmallPhoto(src: string): boolean {
  const photo = PREPARED_PHOTOS[src];
  return Boolean(photo && photo.height < SMALL_PHOTO_HEIGHT && photo.width < SMALL_PHOTO_WIDTH);
}

/** Widest the viewer may show the photo; undefined when its size is unknown. */
export function maxViewerWidth(src: string): number | undefined {
  const photo = PREPARED_PHOTOS[src];
  return photo && Math.round(photo.width * MAX_ENLARGEMENT);
}

/** Photos put first in the admin have a later date than the ones listed when the site was filled. */
const REORDERED_SINCE = Date.parse("2026-12-24T00:00:00Z");

/** Small photos come last, unless the admin put them first (which renews their date). */
export function isListedLast({ src, createdAt }: Pick<PortfolioItem, "src" | "createdAt">): boolean {
  return isSmallPhoto(src) && (!createdAt || new Date(createdAt).getTime() < REORDERED_SINCE);
}
