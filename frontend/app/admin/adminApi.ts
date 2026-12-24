import { API_BASE_URL, clearAdminToken, getAdminToken } from "@/lib/api";

/** The session is over (12 hours, or the code changed): the admin must log in again. */
export class SessionExpiredError extends Error {
  constructor() {
    super("Votre session a expiré. Reconnectez-vous.");
  }
}

interface AdminRequest {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

/** Calls the API as the admin. Throws an Error whose message can be shown as it is. */
export async function adminFetch<T>(path: string, { method = "GET", body }: AdminRequest = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${getAdminToken()}` },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error("Connexion impossible. Vérifiez votre accès à Internet, puis réessayez.");
  }

  if (response.status === 401) {
    clearAdminToken();
    throw new SessionExpiredError();
  }
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(json.error || `Le serveur a répondu une erreur (${response.status}).`);
  }
  return json.data as T;
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Une erreur est survenue. Réessayez.";
}
