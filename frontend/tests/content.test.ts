import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import { homePhoto } from "@/lib/home-photos";
import { DEFAULT_PORTFOLIO } from "@/lib/portfolio-data";
import { PHOTO_TEXTS } from "@/lib/portfolio-texts";
import { DEFAULT_CLIENTS, DEFAULT_SERVICES, isPhoneComplete, telUrl, whatsappUrl } from "@/lib/site-data";
import { PORTFOLIO_CATEGORIES } from "@/lib/types";

const isPublicFile = (src: string) => existsSync(fileURLToPath(new URL(`../public${src}`, import.meta.url)));

describe("photos", () => {
  test("chaque photo a un vrai titre, une description, une catégorie connue et son fichier", () => {
    const incomplete = DEFAULT_PORTFOLIO.filter(
      ({ title, category, description, src }) =>
        !title || title === category || !description || !PORTFOLIO_CATEGORIES.some((known) => known === category) || !isPublicFile(src)
    );
    expect(incomplete).toEqual([]);
  });

  test("aucune photo n'est listée deux fois", () => {
    expect(new Set(DEFAULT_PORTFOLIO.map(({ src }) => src)).size).toBe(DEFAULT_PORTFOLIO.length);
  });

  test("aucun texte ne vise une photo absente", () => {
    const srcs = new Set(DEFAULT_PORTFOLIO.map(({ src }) => src));
    expect(Object.keys(PHOTO_TEXTS).filter((src) => !srcs.has(src))).toEqual([]);
  });

  test("l'accueil garde la photo choisie, sauf si l'admin en met une autre en premier", () => {
    const added = { ...DEFAULT_PORTFOLIO[0], id: 999, src: "/nouvelle.jpg", category: "Mariage" as const };

    expect(homePhoto(DEFAULT_PORTFOLIO, "Mariage", "/mariage-oshakati.jpg")?.src).toBe("/mariage-oshakati.jpg");
    expect(homePhoto([added, ...DEFAULT_PORTFOLIO], "Mariage", "/mariage-oshakati.jpg")?.src).toBe("/nouvelle.jpg");
    expect(homePhoto([], "Mariage", "/mariage-oshakati.jpg")).toBeUndefined();
  });
});

test("chaque service et chaque logo est complet", () => {
  expect(DEFAULT_SERVICES.filter(({ description, image }) => !description || !isPublicFile(image))).toEqual([]);
  expect(DEFAULT_CLIENTS.filter(({ src }) => !isPublicFile(src))).toEqual([]);
});

describe("numéros de téléphone", () => {
  test("refuse un numéro incomplet", () => {
    expect(isPhoneComplete("+228 90")).toBe(false);
    expect(isPhoneComplete("+228 90 78 29 22")).toBe(true);
  });

  test("donne des liens utilisables", () => {
    expect(whatsappUrl("+228 90 78 29 22")).toBe("https://wa.me/22890782922");
    expect(telUrl("+228 90 78 29 22 / +228 22 21 00 00")).toBe("tel:+22890782922");
  });
});
