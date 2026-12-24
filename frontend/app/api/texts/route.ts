import { api, jsonError, publicJson, readJson } from "@/lib/server/http";
import { requireAdmin } from "@/lib/server/auth";
import { cachedTexts, invalidate } from "@/lib/server/cache";
import { InvalidTexts, parseSiteTexts, updateSiteTexts } from "@/lib/server/texts";

export const GET = api(async () => {
  return publicJson(await cachedTexts());
}, "Impossible de récupérer les textes.");

export const PUT = api(async (req: Request) => {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const body = await readJson(req);
  if (!body) return jsonError("Requête invalide.", 400);
  try {
    const updated = await updateSiteTexts(parseSiteTexts(body));
    invalidate("texts");
    return Response.json({ success: true, data: updated });
  } catch (error) {
    if (error instanceof InvalidTexts) return jsonError(error.message, 400);
    throw error;
  }
}, "Erreur lors de l'enregistrement.");
