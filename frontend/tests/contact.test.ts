import { beforeEach, describe, expect, test, vi } from "vitest";

const { addMessage, hit, sendContactConfirmation, sendAdminNotification } = vi.hoisted(() => ({
  addMessage: vi.fn(async (message: object) => ({ id: "1", ...message })),
  hit: vi.fn(async () => 1),
  sendContactConfirmation: vi.fn(async () => {}),
  sendAdminNotification: vi.fn(async () => {}),
}));

vi.mock("next/server", () => ({ after: (task: () => Promise<void>) => task() }));
vi.mock("@/lib/server/db", () => ({ addMessage }));
vi.mock("@/lib/server/cache", () => ({ invalidate: vi.fn() }));
vi.mock("@/lib/server/rateLimit", () => ({ hit }));
vi.mock("@/lib/server/mailer", () => ({ sendContactConfirmation, sendAdminNotification }));

import { POST } from "@/app/api/contact/route";

const REQUEST = {
  name: "Afi",
  email: "Afi@Example.com",
  phone: "+228 90 00 00 00",
  service: "Mariage",
  date: "2027-02-14",
  time: "10:30:00",
  message: "Bonjour",
};

const send = (body: unknown) =>
  POST(new Request("http://localhost/api/contact", { method: "POST", body: JSON.stringify(body) }), undefined);

beforeEach(() => {
  vi.clearAllMocks();
});

describe("formulaire de contact", () => {
  test("enregistre la demande et prévient le client et le studio", async () => {
    const response = await send(REQUEST);

    expect(response.status).toBe(201);
    expect(addMessage).toHaveBeenCalledWith(
      expect.objectContaining({ email: "afi@example.com", date: "2027-02-14", time: "10:30" })
    );
    expect(sendContactConfirmation).toHaveBeenCalledOnce();
    expect(sendAdminNotification).toHaveBeenCalledOnce();
  });

  test.each([
    ["sans nom", { name: "" }],
    ["avec un email invalide", { email: "afi" }],
    ["avec un téléphone invalide", { phone: "abc" }],
    ["avec un message trop long", { message: "a".repeat(5001) }],
  ])("refuse une demande %s", async (_case, change) => {
    const response = await send({ ...REQUEST, ...change });

    expect(response.status).toBe(400);
    expect(addMessage).not.toHaveBeenCalled();
  });

  test("ignore une date impossible au lieu d'échouer", async () => {
    await send({ ...REQUEST, date: "2027-99-99", time: "25:00" });

    expect(addMessage).toHaveBeenCalledWith(expect.objectContaining({ date: undefined, time: undefined }));
  });

  test("n'enregistre pas les robots, sans le leur dire", async () => {
    const response = await send({ ...REQUEST, honeypot: "x" });

    expect(response.status).toBe(200);
    expect(addMessage).not.toHaveBeenCalled();
  });

  test("bloque les envois répétés", async () => {
    hit.mockResolvedValueOnce(6);

    expect((await send(REQUEST)).status).toBe(429);
  });

  test("garde la demande même si l'email ne part pas", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    sendAdminNotification.mockRejectedValueOnce(new Error("SMTP"));

    expect((await send(REQUEST)).status).toBe(201);
  });
});
