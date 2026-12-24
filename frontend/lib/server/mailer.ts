/**
 * mailer.ts — Sends the emails (their content is in email-templates.ts)
 *
 * Configure via .env :
 *   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS
 *   EMAIL_FROM   — adresse expéditeur (ex: noreply@epsigate-photography.com)
 *   EMAIL_ADMIN  — adresse qui reçoit les notifications (ex: contact@epsigate-photography.com)
 */
import nodemailer, { type Transporter } from "nodemailer";
import { DEFAULT_SERVICES, DEFAULT_SETTINGS } from "@/lib/site-data";
import type { MessageItem } from "@/lib/types";
import { confirmationEmail, notificationEmail, replyEmail, type EmailContext } from "./email-templates";
import { siteServices, siteSettings } from "./site-content";

// ─── Transport ────────────────────────────────────────────────────────────────

let _transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (_transporter) return _transporter;

  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE === "true"; // true → port 465
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error(
      "Configuration SMTP incomplète : vérifiez SMTP_HOST, SMTP_USER et SMTP_PASS dans .env"
    );
  }

  _transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: { rejectUnauthorized: process.env.NODE_ENV === "production" },
  });

  return _transporter;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const FROM = () =>
  `"Epsigate Photography" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`;
const ADMIN_EMAIL = () => process.env.EMAIL_ADMIN || process.env.SMTP_USER || "";

/** What the emails take from the site; the default content if it cannot be read. */
async function emailContext(): Promise<EmailContext> {
  try {
    const [settings, services] = await Promise.all([siteSettings(), siteServices()]);
    return { settings, services };
  } catch (err) {
    console.error("Site content unavailable, default content used in the email:", err);
    return { settings: DEFAULT_SETTINGS, services: DEFAULT_SERVICES };
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/** Confirmation to the client after the contact form. Their answer goes to the studio. */
export async function sendContactConfirmation(msg: MessageItem): Promise<void> {
  const context = await emailContext();
  await getTransporter().sendMail({
    from: FROM(),
    to: msg.email,
    replyTo: ADMIN_EMAIL() || undefined,
    ...confirmationEmail(msg, context),
  });
}

/** Notification to the studio. "Reply" in the mail app writes to the client. */
export async function sendAdminNotification(msg: MessageItem): Promise<void> {
  const adminEmail = ADMIN_EMAIL();
  if (!adminEmail) return; // silencieux si non configuré

  const context = await emailContext();
  await getTransporter().sendMail({
    from: FROM(),
    to: adminEmail,
    replyTo: { name: msg.name, address: msg.email },
    ...notificationEmail(msg, context),
  });
}

/** Answer written in the admin, sent to the client. */
export async function sendReply(msg: MessageItem, replyText: string): Promise<void> {
  const context = await emailContext();
  await getTransporter().sendMail({
    from: FROM(),
    to: msg.email,
    replyTo: ADMIN_EMAIL() || undefined,
    ...replyEmail(msg, replyText, context),
  });
}
