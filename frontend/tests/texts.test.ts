import { describe, expect, test, vi } from "vitest";

vi.mock("@/lib/server/database", () => ({ query: vi.fn(), queryOne: vi.fn() }));

import { moveItem } from "@/app/admin/shared";
import { parseSiteTexts } from "@/lib/server/texts";
import { DEFAULT_SITE_TEXTS, MAX_FIELD_PHOTOS } from "@/lib/site-texts";

describe("textes des pages", () => {
  test("accepte les textes de départ", () => {
    expect(parseSiteTexts({ ...DEFAULT_SITE_TEXTS })).toEqual(DEFAULT_SITE_TEXTS);
  });

  test("ne garde que les champs connus et envoyés", () => {
    expect(parseSiteTexts({ homeTitle: "  Bonjour ", inconnu: "x" })).toEqual({ homeTitle: "Bonjour" });
  });

  test("permet de vider les liens et le texte du bandeau", () => {
    expect(parseSiteTexts({ facebookUrl: "", bandText: " " })).toEqual({ facebookUrl: "", bandText: "" });
  });

  test.each([
    [{ homeTitle: " " }, "vide"],
    [{ homeTitle: "a".repeat(81) }, "80"],
    [{ homeTitle: 12 }, "valable"],
    [{ facebookUrl: "javascript:alert(1)" }, "https://"],
    [{ instagramUrl: "http://instagram.com/x" }, "https://"],
    [{ photographerPhoto: "" }, "photo"],
    [{ photographerPhoto: "//ailleurs.com/a.jpg" }, "photo"],
    [{ fieldPhotos: "x" }, "photos"],
    [{ fieldPhotos: [null] }, "photos"],
    [{ fieldPhotos: [{ src: "javascript:alert(1)" }] }, "photos"],
    [{ fieldPhotos: Array(MAX_FIELD_PHOTOS + 1).fill({ src: "/a.jpg" }) }, "maximum"],
  ])("refuse %j", (body, reason) => {
    expect(() => parseSiteTexts(body)).toThrow(reason);
  });
});

describe("changement d'ordre", () => {
  test("échange deux voisins sans modifier la liste", () => {
    const items = ["a", "b", "c"];
    expect(moveItem(items, 1, -1)).toEqual(["b", "a", "c"]);
    expect(moveItem(items, 1, 1)).toEqual(["a", "c", "b"]);
    expect(items).toEqual(["a", "b", "c"]);
  });

  test("ne sort pas de la liste", () => {
    expect(moveItem(["a", "b"], 0, -1)).toEqual(["a", "b"]);
    expect(moveItem(["a", "b"], 1, 1)).toEqual(["a", "b"]);
  });
});
