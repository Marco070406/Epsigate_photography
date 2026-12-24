"use client";

import { useState, type FormEvent } from "react";
import type { SiteSettings } from "@/lib/types";
import { adminFetch } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import { FormEnd, TextField } from "./fields";

interface SettingField {
  key: keyof SiteSettings;
  label: string;
  maxLength?: number;
  type?: "email" | "url";
  hint?: string;
}

/** Only the details shown on the site. */
const FIELDS: SettingField[] = [
  { key: "phone", label: "Téléphone", maxLength: 100, hint: "Affiché en bas de toutes les pages et sur la page Contact." },
  { key: "whatsapp", label: "WhatsApp", maxLength: 50, hint: "Ouvert par les boutons WhatsApp. Avec l'indicatif +228. Laissez vide pour utiliser le téléphone." },
  { key: "email", label: "Email", type: "email", maxLength: 255 },
  { key: "address", label: "Adresse" },
  { key: "zone", label: "Zone d'intervention" },
  { key: "weekdayHours", label: "Horaires en semaine", maxLength: 100 },
  { key: "saturdayHours", label: "Horaires du samedi", maxLength: 100 },
  { key: "responseDelay", label: "Délai de réponse", maxLength: 100 },
  { key: "googleMapsLink", label: "Lien Google Maps", type: "url", hint: "Ouvert par le lien d'itinéraire de la page Contact." },
  { key: "mapEmbedUrl", label: "Adresse de la carte intégrée", type: "url", hint: "Carte affichée sur la page Contact." },
];

interface SettingsTabProps {
  settings: SiteSettings;
  onSaved: (settings: SiteSettings) => void;
  onCodeChanged: () => void;
}

export default function SettingsTab({ settings, onSaved, onCodeChanged }: SettingsTabProps) {
  const { notify } = useAdmin();
  const [form, setForm] = useState(() =>
    Object.fromEntries(FIELDS.map(({ key }) => [key, settings[key] ?? ""]))
  );
  const { sending, error, submit } = useSubmit();

  const save = (event: FormEvent) => {
    event.preventDefault();
    submit(async () => {
      onSaved(await adminFetch<SiteSettings>("/settings", { method: "POST", body: form }));
      notify("Coordonnées enregistrées.");
    });
  };

  return (
    <section>
      <div className="admin-title-row">
        <h1>Réglages</h1>
      </div>
      <form onSubmit={save} className="admin-panel">
        <h2>Coordonnées du site</h2>
        <div className="admin-form-grid">
          {FIELDS.map(({ key, ...field }) => (
            <TextField key={key} {...field} value={form[key]} onChange={(value) => setForm({ ...form, [key]: value })} />
          ))}
        </div>
        <FormEnd error={error} sending={sending} label="Enregistrer les coordonnées" />
      </form>
      <CodeForm onChanged={onCodeChanged} />
    </section>
  );
}

function CodeForm({ onChanged }: { onChanged: () => void }) {
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [repeated, setRepeated] = useState("");
  const { sending, error, setError, submit } = useSubmit();

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (newPin !== repeated) return setError("Les deux nouveaux codes sont différents.");
    submit(async () => {
      await adminFetch("/auth/change-pin", { method: "POST", body: { currentPin, newPin } });
      onChanged();
    });
  };

  return (
    <form onSubmit={save} className="admin-panel">
      <h2>Code d&apos;accès</h2>
      <div className="admin-form-grid">
        <TextField label="Code actuel" type="password" required autoComplete="current-password" value={currentPin} onChange={setCurrentPin} />
        <TextField label="Nouveau code" type="password" required autoComplete="new-password" value={newPin} onChange={setNewPin} hint="6 caractères au minimum, sans espace." />
        <TextField label="Nouveau code, encore une fois" type="password" required autoComplete="new-password" value={repeated} onChange={setRepeated} />
      </div>
      <FormEnd error={error} sending={sending} label="Changer le code" />
    </form>
  );
}
