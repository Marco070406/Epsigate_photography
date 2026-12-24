/**
 * email-templates.ts — Words of the three emails: confirmation to the client,
 * notification to the studio, and answer written in the admin.
 */
import { resolveImageUrl } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";
import { telUrl, whatsappUrl } from "@/lib/site-data";
import type { MessageItem, ServiceItem } from "@/lib/types";
import {
  buttons,
  details,
  layout,
  paragraph,
  quote,
  section,
  withPhoto,
  type Detail,
  type EmailButton,
  type EmailPhoto,
} from "./email-layout";
import type { PublicSettings } from "./site-content";

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

export interface EmailContext {
  settings: PublicSettings;
  services: ServiceItem[];
}

const PURPOSE_LABELS: Readonly<Record<string, string>> = {
  devis: "Demande de devis",
  reservation: "Réservation de séance photo",
  infos: "Informations générales",
  partenariat: "Partenariat et presse",
};

const OTHER_SERVICE = "autre";

const purposeOf = ({ purpose }: MessageItem): string => PURPOSE_LABELS[purpose] ?? purpose;

const findService = ({ service }: MessageItem, services: ServiceItem[]): ServiceItem | undefined =>
  services.find(({ id, title }) => title === service || id === service);

const serviceOf = (msg: MessageItem, services: ServiceItem[]): string =>
  msg.service === OTHER_SERVICE ? "Autre projet" : (findService(msg, services)?.title ?? msg.service);

function photoOf(msg: MessageItem, services: ServiceItem[]): EmailPhoto | undefined {
  const service = findService(msg, services);
  if (!service?.image) return undefined;
  return { src: new URL(resolveImageUrl(service.image), SITE_URL).href, alt: service.title };
}

/** "dimanche 14 février 2027 à 10:30"; empty when neither was given. */
export function when({ date, time }: Pick<MessageItem, "date" | "time">): string {
  const day =
    date &&
    new Date(`${date}T00:00:00Z`).toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  return [day, time && `à ${time}`].filter(Boolean).join(" ");
}

/** International number of a client; null when the country cannot be known. */
export function internationalNumber(phone: string): string | null {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.length === 8) return `228${digits}`;
  return digits.length === 11 && digits.startsWith("228") ? digits : null;
}

const asText = (rows: Detail[]): string => rows.map(({ label, value }) => `${label} : ${value}`).join("\n");

const signature = ({ studioName, address, phone }: PublicSettings): string => [studioName, address, phone].join("\n");

const studioWhatsapp = ({ whatsapp }: PublicSettings): EmailButton => ({
  label: "Écrire sur WhatsApp",
  href: whatsappUrl(whatsapp),
});

/** To the client, once the form is sent. */
export function confirmationEmail(msg: MessageItem, { settings, services }: EmailContext): EmailContent {
  const date = when(msg);
  const rows: Detail[] = [
    { label: "Demande", value: purposeOf(msg) },
    { label: "Service", value: serviceOf(msg, services) },
    ...(date ? [{ label: "Date souhaitée", value: date }] : []),
    { label: "Votre téléphone", value: msg.phone },
  ];
  const title = `Merci ${msg.name}, c’est bien reçu.`;
  const intro = "Votre demande est arrivée au studio. Nous revenons vers vous pour parler de votre projet.";
  const next = "Un détail à ajouter ou une urgence ? Répondez à cet email, ou écrivez-nous sur WhatsApp.";

  return {
    subject: "Nous avons bien reçu votre demande",
    text: [title, intro, `Délai de réponse : ${settings.responseDelay}`, asText(rows), `Votre message :\n${msg.message}`, `${next}\n${whatsappUrl(settings.whatsapp)}`, signature(settings)].join("\n\n"),
    html: layout({
      preview: intro,
      title,
      intro,
      settings,
      content: [
        section("Votre demande", withPhoto(photoOf(msg, services), details(rows))),
        section("Votre message", quote(msg.message)),
        section("Délai de réponse", paragraph(settings.responseDelay) + paragraph(next) + buttons([studioWhatsapp(settings)])),
      ].join(""),
    }),
  };
}

/** To the studio: who, what, when, and one tap to answer. */
export function notificationEmail(msg: MessageItem, { settings, services }: EmailContext): EmailContent {
  const service = serviceOf(msg, services);
  const date = when(msg);
  const intro = [service, date].filter(Boolean).join(", ");
  const number = internationalNumber(msg.phone);
  const mailto = `mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent("Votre demande à Epsigate Photography")}`;
  const received = new Date(msg.createdAt).toLocaleString("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Lome",
  });
  const rows: Detail[] = [
    { label: "Demande", value: purposeOf(msg) },
    { label: "Téléphone", value: msg.phone, href: telUrl(msg.phone) },
    { label: "Email", value: msg.email, href: mailto },
    { label: "Reçue le", value: received },
  ];
  const adminUrl = `${SITE_URL}/admin`;

  return {
    subject: `Nouvelle demande : ${msg.name}, ${service}`,
    text: [`Nouvelle demande de ${msg.name}`, intro, msg.message, asText(rows), `Ouvrir l'admin : ${adminUrl}`].join("\n\n"),
    html: layout({
      preview: msg.message.slice(0, 140),
      title: msg.name,
      intro,
      settings,
      content: [
        section("Son message", quote(msg.message)),
        section(
          "Lui répondre",
          buttons([
            ...(number ? [{ label: "WhatsApp", href: whatsappUrl(number) }] : []),
            { label: "Appeler", href: telUrl(msg.phone) },
            { label: "Email", href: mailto },
          ])
        ),
        section("Sa demande", details(rows)),
        section(null, buttons([{ label: "Ouvrir dans l’admin", href: adminUrl, outlined: true }])),
      ].join(""),
    }),
  };
}

/** To the client: the answer written in the admin, with their message as a reminder. */
export function replyEmail(msg: MessageItem, replyText: string, { settings }: EmailContext): EmailContent {
  const title = `${msg.name}, voici notre réponse.`;
  return {
    subject: "Réponse à votre demande",
    text: [replyText, signature(settings), `Votre message :\n${msg.message}`].join("\n\n"),
    html: layout({
      preview: replyText.slice(0, 140),
      title,
      intro: "Au sujet de votre demande au studio.",
      settings,
      content: [
        section(null, paragraph(replyText)),
        section("Continuons à en parler", paragraph("Répondez à cet email, ou écrivez-nous sur WhatsApp.") + buttons([studioWhatsapp(settings)])),
        section("Votre message", quote(msg.message)),
      ].join(""),
    }),
  };
}
