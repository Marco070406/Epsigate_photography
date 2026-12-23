"use client";

import { DEFAULT_SETTINGS, telUrl, whatsappUrl } from "@/lib/site-data";
import { useApiData } from "@/lib/useApiData";
import { WhatsAppIcon } from "../components/Icons";

export function ContactDetails() {
  const settings = useApiData("/settings", DEFAULT_SETTINGS);

  return (
    <aside className="contact-details" aria-label="Coordonnées">
      <a
        href={whatsappUrl(settings.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-panel"
        id="whatsapp-direct"
      >
        <WhatsAppIcon size={30} />
        <span>
          <strong>Écrire sur WhatsApp</strong>
          {settings.whatsapp}
        </span>
      </a>
      <dl>
        <dt>Téléphone</dt>
        <dd>
          <a href={telUrl(settings.phone)}>{settings.phone}</a>
        </dd>
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
        </dd>
        <dt>Horaires</dt>
        <dd>
          {settings.weekdayHours}
          <br />
          {settings.saturdayHours}
        </dd>
        <dt>Zone d’intervention</dt>
        <dd>{settings.zone}</dd>
        <dt>Délai de réponse</dt>
        <dd>{settings.responseDelay}</dd>
      </dl>
    </aside>
  );
}

export function StudioMap() {
  const settings = useApiData("/settings", DEFAULT_SETTINGS);

  return (
    <section className="studio-map">
      <div className="studio-map-text">
        <h2 className="display-2">Le studio</h2>
        <p>{settings.address}</p>
        <a
          href={settings.googleMapsLink || DEFAULT_SETTINGS.googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
        >
          Ouvrir l’itinéraire
        </a>
      </div>
      <iframe
        src={settings.mapEmbedUrl || DEFAULT_SETTINGS.mapEmbedUrl}
        title={`Localisation Google Maps de ${settings.studioName}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
