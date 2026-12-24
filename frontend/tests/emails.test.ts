import { beforeEach, describe, expect, test, vi } from "vitest";

const { sendMail } = vi.hoisted(() => ({ sendMail: vi.fn() }));
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }));
vi.mock("@/lib/server/site-content", () => ({
  siteSettings: vi.fn().mockRejectedValue(new Error("base")),
  siteServices: vi.fn().mockRejectedValue(new Error("base")),
}));

import { confirmationEmail, internationalNumber, notificationEmail, replyEmail, when } from "@/lib/server/email-templates";
import { sendAdminNotification, sendContactConfirmation } from "@/lib/server/mailer";
import { DEFAULT_SERVICES, DEFAULT_SETTINGS } from "@/lib/site-data";
import type { MessageItem } from "@/lib/types";

const CONTEXT = { settings: DEFAULT_SETTINGS, services: DEFAULT_SERVICES };
const MESSAGE: MessageItem = {
  id: "1",
  name: "Afi Mensah",
  email: "afi@example.com",
  phone: "90 00 00 00",
  purpose: "devis",
  service: "Mariage",
  date: "2027-02-14",
  time: "10:30",
  message: "Bonjour,\nnous nous marions.",
  status: "nouveau",
  createdAt: "2026-12-24T09:12:00Z",
};
const HOSTILE = { ...MESSAGE, name: '<img src=x onerror="a">', message: "<script>a</script>", service: "<b>x</b>" };

describe("contenu des emails", () => {
  test("rappelle sa demande au client, avec la photo du service", () => {
    const { html, text } = confirmationEmail(MESSAGE, CONTEXT);

    for (const content of [html, text]) {
      expect(content).toContain("dimanche 14 février 2027 à 10:30");
      expect(content).toContain(DEFAULT_SETTINGS.responseDelay);
    }
    expect(html).toContain("Bonjour,<br>nous nous marions.");
    expect(html).toMatch(/<img [^>]*src="https:\/\/[^"]+\.jpg"/);
  });

  test("se passe de la photo et de la date quand il n'y en a pas", () => {
    const { html } = confirmationEmail({ ...MESSAGE, service: "autre", date: undefined, time: undefined }, CONTEXT);

    expect(html).toContain("Autre projet");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("Date souhaitée");
  });

  test("donne au studio de quoi répondre tout de suite", () => {
    const { subject, html } = notificationEmail(MESSAGE, CONTEXT);

    expect(subject).toBe("Nouvelle demande : Afi Mensah, Mariage");
    for (const href of ["https://wa.me/22890000000", "tel:90000000", "mailto:afi%40example.com"]) {
      expect(html).toContain(`href="${href}`);
    }
  });

  test("n'affiche jamais de code écrit par un visiteur", () => {
    const emails = [confirmationEmail(HOSTILE, CONTEXT), notificationEmail(HOSTILE, CONTEXT), replyEmail(HOSTILE, "<script>b</script>", CONTEXT)];

    for (const { html } of emails) expect(html).not.toMatch(/<script|<img src=x|<b>x/);
  });

  test.each([
    ["+33 6 12 34 56 78", "33612345678"],
    ["0033612345678", "33612345678"],
    ["90 78 29 22", "22890782922"],
    ["228 90 78 29 22", "22890782922"],
    ["06 12 34 56 78", null],
  ])("lit le numéro %s", (phone, expected) => {
    expect(internationalNumber(phone)).toBe(expected);
  });

  test("écrit l'heure seule sans date", () => {
    expect(when({ time: "09:00" })).toBe("à 09:00");
    expect(when({})).toBe("");
  });
});

describe("envoi des emails", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("SMTP_HOST", "smtp.test");
    vi.stubEnv("SMTP_USER", "studio@example.com");
    vi.stubEnv("SMTP_PASS", "essai");
    vi.stubEnv("EMAIL_ADMIN", "studio@example.com");
  });

  test("les réponses arrivent à la bonne personne, même si le contenu du site est illisible", async () => {
    await sendContactConfirmation(MESSAGE);
    await sendAdminNotification(MESSAGE);

    expect(sendMail).toHaveBeenNthCalledWith(1, expect.objectContaining({ to: MESSAGE.email, replyTo: "studio@example.com" }));
    expect(sendMail).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({ to: "studio@example.com", replyTo: { name: MESSAGE.name, address: MESSAGE.email } })
    );
  });
});
