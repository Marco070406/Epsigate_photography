/**
 * Runs the migration on a real PostgreSQL. Needs TEST_DATABASE_URL, a local
 * database named "…test…": its tables are dropped before each test.
 */
import { Client } from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { DEFAULT_PORTFOLIO } from "@/lib/portfolio-data";
import { CONTENT_SQL } from "@/lib/server/content";
import { SCHEMA_SQL, SEED_SQL } from "@/lib/server/schema";
import { DEFAULT_SERVICES } from "@/lib/site-data";

const url = process.env.TEST_DATABASE_URL;
/** The tables are dropped: never run on another database than one made for the tests. */
const isTestDatabase = (address: string): boolean => {
  const { hostname, pathname } = new URL(address);
  return ["localhost", "127.0.0.1"].includes(hostname) && pathname.includes("test");
};

describe.skipIf(!url)("mise à jour de la base", () => {
  let client: Client;

  const migrate = async () => {
    await client.query(SCHEMA_SQL);
    await client.query(CONTENT_SQL);
  };
  const photo = async (src: string) =>
    (await client.query("SELECT title, description FROM portfolio WHERE src = $1", [src])).rows[0];

  beforeAll(async () => {
    if (!url || !isTestDatabase(url)) {
      throw new Error("TEST_DATABASE_URL doit viser une base locale dont le nom contient « test » : ses tables sont effacées.");
    }
    client = new Client({ connectionString: url });
    await client.connect();
  });
  afterAll(async () => {
    await client?.end();
  });
  beforeEach(async () => {
    await client.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
    await client.query(SCHEMA_SQL);
    await client.query(SEED_SQL);
    await client.query(CONTENT_SQL);
  });

  test("remplit une base neuve avec les mêmes textes que le site", async () => {
    const { rows } = await client.query("SELECT src, title, description FROM portfolio");
    const expected = DEFAULT_PORTFOLIO.map(({ src, title, description }) => ({ src, title, description }));

    expect(rows).toHaveLength(expected.length);
    expect(rows).toEqual(expect.arrayContaining(expected));
    const services = await client.query("SELECT id, description FROM services");
    expect(services.rows).toEqual(
      expect.arrayContaining(DEFAULT_SERVICES.map(({ id, description }) => ({ id, description })))
    );
  });

  test("complète les textes vides d'une base déjà en ligne", async () => {
    await client.query("UPDATE portfolio SET title = 'Commercial', description = '' WHERE src = '/burger.jpg'");
    await client.query("UPDATE services SET description = '' WHERE id = 'evenementiel'");
    await migrate();

    expect(await photo("/burger.jpg")).toEqual({
      title: "Burger et frites",
      description: expect.stringContaining("burger"),
    });
    const { rows } = await client.query("SELECT description FROM services WHERE id = 'evenementiel'");
    expect(rows[0].description).not.toBe("");
  });

  test("ne touche pas à ce qui a été écrit ou retiré dans l'admin", async () => {
    await client.query("UPDATE portfolio SET title = 'Mon titre', description = '' WHERE src = '/burger.jpg'");
    await client.query("UPDATE portfolio SET description = 'Mon texte' WHERE src IN ('/crepuscule.jpg', '/taxi.jpg')");
    await client.query("UPDATE services SET description = 'Mon service' WHERE id IN ('retouche', 'mariage')");
    await client.query("INSERT INTO removed_photos (src) VALUES ('/barman.jpg')");
    await client.query("DELETE FROM portfolio WHERE src = '/barman.jpg'");
    await migrate();

    expect(await photo("/burger.jpg")).toEqual({ title: "Mon titre", description: "" });
    expect((await photo("/crepuscule.jpg")).description).toBe("Mon texte");
    expect((await photo("/taxi.jpg")).description).toBe("Mon texte");
    expect(await photo("/barman.jpg")).toBeUndefined();
    const { rows } = await client.query("SELECT DISTINCT description FROM services WHERE id IN ('retouche', 'mariage')");
    expect(rows).toEqual([{ description: "Mon service" }]);
  });

  test("garde les textes des pages et l'ordre des services", async () => {
    await client.query(`INSERT INTO site_texts (id, data) VALUES (1, '{"homeTitle":"Mon titre"}')`);
    await client.query("UPDATE services SET position = 1 WHERE id = 'retouche'");
    await migrate();

    expect((await client.query("SELECT data FROM site_texts")).rows).toEqual([{ data: { homeTitle: "Mon titre" } }]);
    const { rows } = await client.query("SELECT position FROM services WHERE id = 'retouche'");
    expect(rows[0].position).toBe(1);
  });
});
