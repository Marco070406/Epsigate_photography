"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { telUrl, whatsappUrl } from "@/lib/site-data";
import type { PublicSettings } from "@/lib/server/site-content";
import FullLoadLink from "./FullLoadLink";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

const FOOTER_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

interface FooterProps {
  settings: PublicSettings;
  facebookUrl: string;
  instagramUrl: string;
}

export default function Footer({ settings, facebookUrl, instagramUrl }: FooterProps) {
  const pathname = usePathname();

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
            {facebookUrl && (
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Epsigate Photography sur Facebook">
                <FacebookIcon size={26} />
              </a>
            )}
            {instagramUrl && (
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Epsigate Photography sur Instagram">
                <InstagramIcon size={26} />
              </a>
            )}
          </div>
        </div>
        <p className="footer-wordmark" aria-hidden="true">
          Epsigate
        </p>
        <div className="container footer-bottom">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Epsigate Photography, Lomé, Togo</p>
          <Link href="/confidentialite">Confidentialité</Link>
          <FullLoadLink href="/admin">Espace administration</FullLoadLink>
        </div>
      </footer>
    </>
  );
}
