import { api, jsonError, readJson, type IdContext } from "@/lib/server/http";
import { deleteClient, moveClientFirst, updateClient } from "@/lib/server/clients";
import { requireAdmin } from "@/lib/server/auth";
import { invalidate } from "@/lib/server/cache";
import { parseId, parseLogo } from "@/lib/server/validation";

const NOT_FOUND = "Logo introuvable.";

export const PUT = api(async (req: Request, { params }: IdContext) => {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const id = parseId((await params).id);
  if (id === null) return jsonError(NOT_FOUND, 404);
  const body = (await readJson(req)) ?? {};
  const name = body.name === undefined ? undefined : String(body.name).trim().slice(0, 255);
  // The image and its size change together
  const logo = body.src === undefined ? {} : parseLogo(body);
  if (name === "" || !logo) return jsonError("Nom et logo requis.", 400);
  const updated = body.moveFirst === true ? await moveClientFirst(id) : await updateClient(id, { name, ...logo });
  if (!updated) return jsonError(NOT_FOUND, 404);
  invalidate("clients");
  return Response.json({ success: true, data: updated });
}, "Erreur lors de la mise à jour.");

export const DELETE = api(async (req: Request, { params }: IdContext) => {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const id = parseId((await params).id);
  if (id === null || !(await deleteClient(id))) return jsonError(NOT_FOUND, 404);
  invalidate("clients");
  return Response.json({ success: true, message: "Logo retiré." });
}, "Erreur lors de la suppression.");
