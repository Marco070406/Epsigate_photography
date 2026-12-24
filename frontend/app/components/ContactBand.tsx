import Link from "next/link";
import { whatsappUrl } from "@/lib/site-data";
import { siteSettings, siteTexts } from "@/lib/server/site-content";
import { WhatsAppIcon } from "./Icons";

/** Closing invitation shared by every public page. */
export default async function ContactBand() {
  const [settings, texts] = await Promise.all([siteSettings(), siteTexts()]);

  return (
    <section className="contact-band">
      <div className="container contact-band-inner">
        <h2 className="display-2">{texts.bandTitle}</h2>
        <div className="contact-band-side">
          {texts.bandText && <p>{texts.bandText}</p>}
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
