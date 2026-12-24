import { api, publicJson, jsonError, readJson } from "@/lib/server/http";
import { addClient } from "@/lib/server/clients";
import { cachedClients, invalidate } from "@/lib/server/cache";
import { requireAdmin } from "@/lib/server/auth";
import { parseLogo } from "@/lib/server/validation";

export const GET = api(async () => {
  return publicJson(await cachedClients());
}, "Impossible de récupérer les logos.");

export const POST = api(async (req: Request) => {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const body = (await readJson(req)) ?? {};
  const name = String(body.name ?? "").trim();
  const logo = parseLogo(body);
  if (!name || !logo) return jsonError("Nom et logo requis.", 400);
  const added = await addClient({ name: name.slice(0, 255), ...logo });
  invalidate("clients");
  return Response.json({ success: true, data: added }, { status: 201 });
}, "Erreur lors de l'ajout du logo.");
