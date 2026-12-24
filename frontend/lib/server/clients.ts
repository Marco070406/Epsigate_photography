/**
 * clients.ts — Data access for the client logos of the home page.
 */
import type { ClientLogo } from "@/lib/types";
import { query, queryOne } from "./database";

export type ClientLogoFields = Omit<ClientLogo, "id">;

const COLUMNS = "id, name, src, width, height";

export async function getClients(): Promise<ClientLogo[]> {
  return query<ClientLogo>(`SELECT ${COLUMNS} FROM client_logos ORDER BY position, id`);
}

export async function addClient({ name, src, width, height }: ClientLogoFields): Promise<ClientLogo> {
  const rows = await query<ClientLogo>(
    `INSERT INTO client_logos (name, src, width, height, position)
     SELECT $1, $2, $3::int, $4::int, COALESCE(MAX(position), 0) + 1 FROM client_logos
     RETURNING ${COLUMNS}`,
    [name, src, width, height]
  );
  return rows[0];
}

/** Fields left out keep their value. */
export async function updateClient(
  id: number,
  { name, src, width, height }: Partial<ClientLogoFields>
): Promise<ClientLogo | null> {
  return queryOne<ClientLogo>(
    `UPDATE client_logos
     SET name = COALESCE($2, name), src = COALESCE($3, src),
         width = COALESCE($4, width), height = COALESCE($5, height)
     WHERE id = $1 RETURNING ${COLUMNS}`,
    [id, name ?? null, src ?? null, width ?? null, height ?? null]
  );
}

export async function moveClientFirst(id: number): Promise<ClientLogo | null> {
  return queryOne<ClientLogo>(
    `UPDATE client_logos SET position = (SELECT MIN(position) - 1 FROM client_logos)
     WHERE id = $1 RETURNING ${COLUMNS}`,
    [id]
  );
}

export async function deleteClient(id: number): Promise<boolean> {
  return (await queryOne("DELETE FROM client_logos WHERE id = $1 RETURNING id", [id])) !== null;
}
