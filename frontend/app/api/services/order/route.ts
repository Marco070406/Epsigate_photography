import { api, jsonError, readJson } from "@/lib/server/http";
import { orderServices } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { invalidate } from "@/lib/server/cache";
import { cleanList } from "@/lib/server/validation";

/** Body: { ids } — every service, in the order of the site. */
export const PUT = api(async (req: Request) => {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const ids = cleanList((await readJson(req))?.ids);
  if (ids.length === 0) return jsonError("Ordre invalide.", 400);
  const services = await orderServices(ids);
  invalidate("services");
  return Response.json({ success: true, data: services });
}, "Erreur lors du changement d'ordre.");
