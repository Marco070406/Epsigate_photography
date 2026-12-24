import { describe, expect, test } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { parseOpeningHours, studioJsonLd } from "@/lib/seo";
import { DEFAULT_SETTINGS } from "@/lib/site-data";
import { DEFAULT_SITE_TEXTS } from "@/lib/site-texts";

const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

describe("horaires pour Google", () => {
  test.each([
    ["Lundi – Vendredi : 08:30 – 18:30", WEEK, "08:30", "18:30"],
    ["Lundi - Vendredi : 08:30 - 18:30", WEEK, "08:30", "18:30"],
    ["Du lundi au vendredi, 8h à 18h30", WEEK, "08:00", "18:30"],
    ["Samedi : 09:00 – 18:00 (Shooting sur réservation)", ["Saturday"], "09:00", "18:00"],
    ["Samedi et dimanche : 10h - 16h", ["Saturday", "Sunday"], "10:00", "16:00"],
  ])("lit « %s »", (text, dayOfWeek, opens, closes) => {
    expect(parseOpeningHours(text)).toMatchObject({ dayOfWeek, opens, closes });
  });

  test.each(["", "Sur rendez-vous", "Samedi : fermé", "Lundi : 18h - 8h", "Lundi : 8h - 12h, 14h - 18h"])(
    "n'invente rien pour « %s »",
    (text) => {
      expect(parseOpeningHours(text)).toBeNull();
    }
  );
});

describe("fiche du studio", () => {
  test("reprend l'adresse, le téléphone, la position et les deux horaires", () => {
    const studio = studioJsonLd(DEFAULT_SETTINGS, DEFAULT_SITE_TEXTS);

    expect(studio).toMatchObject({
      "@type": "LocalBusiness",
      telephone: "+22890782922",
      address: { streetAddress: "Djidjolé, à côté de l'école des sourds", addressLocality: "Lomé", addressCountry: "TG" },
      geo: { latitude: 6.1844304, longitude: 1.1966077 },
    });
    expect(studio.openingHoursSpecification).toHaveLength(2);
  });

  test("laisse de côté ce qui manque", () => {
    const studio = studioJsonLd({ ...DEFAULT_SETTINGS, weekdayHours: "", saturdayHours: "", mapEmbedUrl: "" }, DEFAULT_SITE_TEXTS);

    expect(studio).not.toHaveProperty("openingHoursSpecification");
    expect(studio).not.toHaveProperty("geo");
  });
});

test("le plan du site liste les pages publiques, avec des adresses complètes", async () => {
  const pages = await sitemap();

  expect(pages.map(({ url }) => new URL(url).pathname)).toEqual([
    "/", "/portfolio", "/services", "/a-propos", "/contact", "/confidentialite",
  ]);
  expect(pages[1].images).toHaveLength(124);
  expect(pages.flatMap(({ images }) => images ?? []).every((src) => src.startsWith("https://"))).toBe(true);
  expect(robots().sitemap).toMatch(/^https:\/\/.+\/sitemap\.xml$/);
});
