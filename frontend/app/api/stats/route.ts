import { api, publicJson } from "@/lib/server/http";
import { cachedStats } from "@/lib/server/cache";

export const GET = api(async () => {
  return publicJson(await cachedStats());
}, "Impossible de récupérer les statistiques.");
