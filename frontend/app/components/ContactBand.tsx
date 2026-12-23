"use client";

import Link from "next/link";
import { DEFAULT_SETTINGS, whatsappUrl } from "@/lib/site-data";
import { useApiData } from "@/lib/useApiData";
import { WhatsAppIcon } from "./Icons";

interface ContactBandProps {
  title: string;
  text: string;
}

/** Closing invitation shared by every public page. */
export default function ContactBand({ title, text }: ContactBandProps) {
  const settings = useApiData("/settings", DEFAULT_SETTINGS);

  return (
    <section className="contact-band">
      <div className="container contact-band-inner">
        <h2 className="display-2">{title}</h2>
        <div className="contact-band-side">
          <p>{text}</p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-primary">
              Demander un devis
            </Link>
            <a
              href={whatsappUrl(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <WhatsAppIcon size={18} />
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
