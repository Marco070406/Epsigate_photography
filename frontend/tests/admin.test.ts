import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const { queryOne } = vi.hoisted(() => ({ queryOne: vi.fn() }));
vi.mock("@/lib/server/database", () => ({ query: vi.fn(), queryOne }));

import { createAdminToken, requireAdmin } from "@/lib/server/auth";
import { cleanList, parseId, parseLogo } from "@/lib/server/validation";

const request = (token?: string) =>
  new Request("http://localhost/api/portfolio", { headers: token ? { authorization: `Bearer ${token}` } : {} });

describe("accès à l'admin", () => {
  beforeEach(() => {
    queryOne.mockResolvedValue({ pin: "code-de-test" });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  test("accepte une session valide", async () => {
    expect(await requireAdmin(request(await createAdminToken()))).toBeNull();
  });

  test.each([undefined, "faux", "9999999999.faux"])("refuse la session « %s »", async (token) => {
    expect((await requireAdmin(request(token)))?.status).toBe(401);
  });

  test("refuse une session de plus de 12 heures", async () => {
    vi.useFakeTimers();
    const token = await createAdminToken();
    vi.advanceTimersByTime(12 * 60 * 60 * 1000 + 2000);

    expect((await requireAdmin(request(token)))?.status).toBe(401);
  });

  test("ferme les sessions quand le code change", async () => {
    const token = await createAdminToken();
    queryOne.mockResolvedValue({ pin: "autre-code" });

    expect((await requireAdmin(request(token)))?.status).toBe(401);
  });
});

describe("données envoyées par l'admin", () => {
  test("lit les identifiants et les listes", () => {
    expect([parseId("12"), parseId("0"), parseId("1.5"), parseId("abc")]).toEqual([12, null, null, null]);
    expect(cleanList([" a ", "", "b"])).toEqual(["a", "b"]);
    expect(cleanList("a")).toEqual([]);
  });

  test("n'accepte que des logos utilisables", () => {
    expect(parseLogo({ src: "/logos/a.webp", width: 100, height: 50 })).not.toBeNull();
    expect(parseLogo({ src: "javascript:alert(1)", width: 100, height: 50 })).toBeNull();
    expect(parseLogo({ src: "//ailleurs.com/a.webp", width: 100, height: 50 })).toBeNull();
    expect(parseLogo({ src: "/logos/a.webp", width: 9000, height: 50 })).toBeNull();
  });
});
