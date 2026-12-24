import { studioJsonLd } from "@/lib/seo";
import { siteSettings, siteTexts } from "@/lib/server/site-content";

/** Address, phone and hours of the studio for search engines; nothing is shown. */
export default async function StudioJsonLd() {
  // "<" is escaped: a text of the admin cannot close the script
  const [settings, texts] = await Promise.all([siteSettings(), siteTexts()]);
  const json = JSON.stringify(studioJsonLd(settings, texts)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
