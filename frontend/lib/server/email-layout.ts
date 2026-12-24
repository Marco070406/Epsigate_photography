/**
 * email-layout.ts — Building blocks of the emails, in the colours of the site.
 *
 * Mail apps ignore most modern CSS: the layout uses tables with inline styles.
 * The <style> block only adds what an app can safely ignore (phones, cropping).
 */
import { SITE_URL } from "@/lib/seo";
import { telUrl } from "@/lib/site-data";
import type { PublicSettings } from "./site-content";

/** Same values as the light theme of app/globals.css. */
const COLOR = {
  page: "#faf8f6",
  sheet: "#ffffff",
  text: "#1a1a1a",
  soft: "#555555",
  line: "#e5e0dc",
  gold: "#d4af37",
  goldText: "#86650b",
  onGold: "#1a1408",
} as const;

const FONT = "'Century Gothic',CenturyGothic,Outfit,'Avenir Next',Avenir,'Segoe UI',Arial,sans-serif";

/** Escapes user-supplied text before inserting it into an HTML email. */
export function esc(value: string | undefined | null): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escaped text keeping its line breaks, in every mail app. */
const multiline = (text: string): string => esc(text).replace(/\r?\n/g, "<br>");

export const paragraph = (text: string): string =>
  `<p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:${COLOR.text};word-break:break-word;">${multiline(text)}</p>`;

const heading = (text: string): string =>
  `<h2 style="margin:0 0 18px;font-size:21px;line-height:1.3;font-weight:700;color:${COLOR.text};">${esc(text)}</h2>`;

export function section(title: string | null, content: string): string {
  return `<tr><td class="pad" style="padding:36px 44px 0;">${title ? heading(title) : ""}${content}</td></tr>`;
}

/** The words of the client, set apart by a gold rule. */
export function quote(text: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding:2px 0 2px 20px;border-left:3px solid ${COLOR.gold};font-size:16px;line-height:1.65;color:${COLOR.text};word-break:break-word;">${multiline(text)}</td>
</tr></table>`;
}

export interface Detail {
  label: string;
  value: string;
  href?: string;
}

const link = (href: string, text: string): string =>
  `<a href="${esc(href)}" style="color:${COLOR.goldText};text-decoration:underline;">${esc(text)}</a>`;

export function details(rows: Detail[]): string {
  const cells = rows.map(({ label, value, href }, index) => {
    const line = index === rows.length - 1 ? "0" : `1px solid ${COLOR.line}`;
    return `<tr><td style="padding:${index === 0 ? 0 : 12}px 0 12px;border-bottom:${line};">
<div style="font-size:14px;line-height:1.5;color:${COLOR.soft};">${esc(label)}</div>
<div style="font-size:16px;line-height:1.5;font-weight:700;color:${COLOR.text};word-break:break-word;">${href ? link(href, value) : esc(value)}</div>
</td></tr>`;
  });
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${cells.join("")}</table>`;
}

export interface EmailPhoto {
  src: string;
  alt: string;
}

/** Photo beside the content on a computer, above it on a phone. */
export function withPhoto(photo: EmailPhoto | undefined, content: string): string {
  if (!photo) return content;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="stack photo-cell" width="212" valign="top" style="width:212px;padding-right:28px;"><img class="photo" src="${esc(photo.src)}" alt="${esc(photo.alt)}" width="212" style="display:block;width:212px;max-width:100%;border:0;font-size:14px;color:${COLOR.soft};"></td>
<td class="stack" valign="top">${content}</td>
</tr></table>`;
}

export interface EmailButton {
  label: string;
  href: string;
  outlined?: boolean;
}

/** The first button is the main action, unless outlined. */
export function buttons(list: EmailButton[]): string {
  const cells = list.map(({ label, href, outlined }, index) => {
    const [background, border] = index === 0 && !outlined ? [COLOR.gold, COLOR.gold] : [COLOR.sheet, COLOR.text];
    return `<td class="stack button" style="padding:0 12px 12px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="${background}" style="border-radius:999px;border:1px solid ${border};background:${background};"><a href="${esc(href)}" style="display:block;padding:13px 24px;font-size:15px;line-height:20px;font-weight:700;color:${COLOR.onGold};text-decoration:none;white-space:nowrap;">${esc(label)}</a></td>
</tr></table></td>`;
  });
  return `<table role="presentation" class="full" cellpadding="0" cellspacing="0" border="0"><tr>${cells.join("")}</tr></table>`;
}

interface EmailLayout {
  /** Shown after the subject in the list of messages */
  preview: string;
  title: string;
  intro: string;
  /** Rows made with section() */
  content: string;
  settings: PublicSettings;
}

const footerLink = (href: string, text: string): string =>
  `<a href="${esc(href)}" style="color:${COLOR.soft};text-decoration:underline;">${esc(text)}</a>`;

export function layout({ preview, title, intro, content, settings }: EmailLayout): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<meta name="format-detection" content="telephone=no,date=no,address=no,email=no">
<title>${esc(title)}</title>
<style>
:root { color-scheme: light only; }
@media screen {
  .photo { height: 268px; object-fit: cover; object-position: 50% 20%; }
}
@media screen and (max-width: 600px) {
  .outer { padding: 0 !important; }
  .pad { padding-left: 24px !important; padding-right: 24px !important; }
  .hero { padding-top: 36px !important; padding-bottom: 36px !important; }
  .title { font-size: 32px !important; }
  .full { width: 100% !important; }
  .stack { display: block !important; width: 100% !important; box-sizing: border-box !important; }
  .photo-cell { padding: 0 0 24px !important; }
  .photo { width: 100% !important; height: 300px !important; }
  .button { padding-right: 0 !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background:${COLOR.page};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${esc(preview)}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.page}" style="background:${COLOR.page};"><tr>
<td class="outer" align="center" style="padding:32px 16px;">
<table role="presentation" class="full" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.sheet}" style="width:600px;max-width:100%;background:${COLOR.sheet};font-family:${FONT};text-align:left;">
<tr><td class="pad" style="padding:24px 44px;"><a href="${SITE_URL}" style="font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-0.03em;color:${COLOR.text};text-decoration:none;">Epsigate</a></td></tr>
<tr><td class="pad hero" bgcolor="${COLOR.gold}" style="padding:48px 44px;background:${COLOR.gold};">
<h1 class="title" style="margin:0;font-size:40px;line-height:1.12;font-weight:400;letter-spacing:-0.03em;color:${COLOR.onGold};word-break:break-word;">${esc(title)}</h1>
<p style="margin:16px 0 0;font-size:17px;line-height:1.55;color:${COLOR.onGold};word-break:break-word;">${esc(intro)}</p>
</td></tr>
${content}
<tr><td class="pad" style="padding:40px 44px 36px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding-top:24px;border-top:1px solid ${COLOR.line};font-size:14px;line-height:1.7;color:${COLOR.soft};">
<strong style="color:${COLOR.text};">${esc(settings.studioName)}</strong><br>
${esc(settings.address)}<br>
${footerLink(telUrl(settings.phone), settings.phone)}<br>
${footerLink(SITE_URL, new URL(SITE_URL).host)}
</td></tr></table>
</td></tr>
</table>
</td></tr></table>
</body>
</html>`;
}
