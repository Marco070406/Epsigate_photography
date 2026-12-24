import type { MetadataRoute } from "next";
import { resolveImageUrl } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";
import { sitePortfolio, siteServices, siteTexts } from "@/lib/server/site-content";

export const revalidate = 3600;

/** Absolute addresses, without duplicates, safe inside XML. */
function imageUrls(srcs: string[]): string[] {
  return [...new Set(srcs)].map((src) => new URL(resolveImageUrl(src), SITE_URL).href.replaceAll("&", "&amp;"));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [photos, services, texts] = await Promise.all([sitePortfolio(), siteServices(), siteTexts()]);
  return [
    { url: SITE_URL, images: imageUrls([texts.photographerPhoto]) },
    { url: `${SITE_URL}/portfolio`, images: imageUrls(photos.map(({ src }) => src)) },
    { url: `${SITE_URL}/services`, images: imageUrls(services.map(({ image }) => image)) },
    { url: `${SITE_URL}/a-propos`, images: imageUrls(texts.fieldPhotos.map(({ src }) => src)) },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/confidentialite` },
  ];
}
