import { api, publicJson, jsonError, readJson } from "@/lib/server/http";
import { addService } from "@/lib/server/db";
import { cachedServices, invalidate } from "@/lib/server/cache";
import { requireAdmin } from "@/lib/server/auth";
import { cleanList } from "@/lib/server/validation";

export const GET = api(async (req: Request) => {
  return publicJson(req, await cachedServices());
}, "Impossible de récupérer les prestations.");

export const POST = api(async (req: Request) => {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const { title, badge, image, description, advantages, price } = (await readJson(req)) ?? {};
  if (!title) return jsonError("Titre requis.", 400);
  const newService = await addService({
    title: String(title).trim(), badge: String(badge || "").trim(),
    image: String(image || "/danse-rouge.jpg").trim(),
    description: String(description || "").trim(),
    advantages: cleanList(advantages),
    // Not shown on the site, but the column is required
    price: String(price || "Sur devis").trim(),
  });
  invalidate("services");
  return Response.json({ success: true, data: newService }, { status: 201 });
}, "Erreur lors de l'ajout de la prestation.");
