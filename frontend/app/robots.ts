import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** /admin is not listed: its "noindex" header only works if robots can read the page. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
