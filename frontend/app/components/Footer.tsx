"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_SETTINGS, FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL, telUrl, whatsappUrl } from "@/lib/site-data";
import { useApiData } from "@/lib/useApiData";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "./Icons";

const FOOTER_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const settings = useApiData("/settings", DEFAULT_SETTINGS);

  // Ne pas afficher le footer public sur l'espace d'administration
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Floating WhatsApp shortcut, on every public page */}
      <a
        href={whatsappUrl(settings.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Écrire à Epsigate sur WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>
      <footer className="footer" id="footer">
        <div className="container footer-grid">
          <address className="footer-contact">
            <a href={telUrl(settings.phone)}>{settings.phone}</a>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <span>{settings.address}</span>
          </address>
          <nav className="footer-links" aria-label="Pied de page">
            {FOOTER_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="footer-social">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Epsigate Photography sur Facebook"
            >
              <FacebookIcon size={26} />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Epsigate Photography sur Instagram"
            >
              <InstagramIcon size={26} />
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Epsigate Photography sur TikTok"
            >
              <TikTokIcon size={26} />
            </a>
          </div>
        </div>
        <p className="footer-wordmark" aria-hidden="true">
          Epsigate
        </p>
        <div className="container footer-bottom">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Epsigate Photography, Lomé, Togo</p>
          <Link href="/admin" prefetch={false}>
            Espace administration
          </Link>
        </div>
      </footer>
    </>
  );
}
