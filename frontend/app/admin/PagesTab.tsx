"use client";

import { useState, type FormEvent } from "react";
import { TEXT_RULES, type SiteTexts, type TextKey } from "@/lib/site-texts";
import type { PortfolioItem } from "@/lib/types";
import { adminFetch } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import FieldPhotosField from "./FieldPhotosField";
import { FormEnd, TextField } from "./fields";
import ImageField from "./ImageField";

interface PageSection {
  title: string;
  fields: { key: TextKey; rows?: number; hint?: string }[];
  image?: { key: "photographerPhoto"; label: string };
  hasFieldPhotos?: boolean;
}

const SECTIONS: PageSection[] = [
  {
    title: "Accueil",
    fields: [
      { key: "homeTitle" },
      { key: "homeIntro", rows: 4 },
      { key: "homeQuote", rows: 5, hint: "Affichée sur le fond jaune, à côté de la photo du photographe." },
      { key: "photographerName", hint: "Affiché aussi à la fin du texte de la page À propos." },
    ],
    image: { key: "photographerPhoto", label: "Photo du photographe" },
  },
  {
    title: "À propos",
    fields: [
      { key: "aboutTitle" },
      { key: "aboutHeading", rows: 2 },
      { key: "aboutText", rows: 8, hint: "Passez à la ligne pour commencer un nouveau paragraphe." },
    ],
    hasFieldPhotos: true,
  },
  {
    title: "Bas des pages",
    fields: [
      { key: "bandTitle", hint: "Bandeau affiché avant le pied de page." },
      { key: "bandText", rows: 2, hint: "Affiché aussi en haut de la page Contact. Laissez vide pour ne rien afficher." },
      { key: "facebookUrl", hint: "Laissez vide pour retirer le logo Facebook." },
      { key: "instagramUrl", hint: "Laissez vide pour retirer le logo Instagram." },
    ],
  },
];

interface PagesTabProps {
  texts: SiteTexts;
  onSaved: (texts: SiteTexts) => void;
  photos: PortfolioItem[];
}

export default function PagesTab({ texts, onSaved, photos }: PagesTabProps) {
  return (
    <section>
      <div className="admin-title-row">
        <h1>Pages</h1>
      </div>
      {SECTIONS.map((section) => (
        <SectionForm key={section.title} section={section} texts={texts} onSaved={onSaved} photos={photos} />
      ))}
    </section>
  );
}

function SectionForm({ section, texts, onSaved, photos }: PagesTabProps & { section: PageSection }) {
  const { notify } = useAdmin();
  const { title, fields, image, hasFieldPhotos } = section;
  const [form, setForm] = useState<Partial<SiteTexts>>(() => ({
    ...Object.fromEntries(fields.map(({ key }) => [key, texts[key]])),
    ...(image && { [image.key]: texts[image.key] }),
    ...(hasFieldPhotos && { fieldPhotos: texts.fieldPhotos }),
  }));
  const { sending, error, submit } = useSubmit();

  const change = (changes: Partial<SiteTexts>) => setForm((current) => ({ ...current, ...changes }));

  const save = (event: FormEvent) => {
    event.preventDefault();
    submit(async () => {
      onSaved(await adminFetch<SiteTexts>("/texts", { method: "PUT", body: form }));
      notify(`« ${title} » enregistré.`);
    });
  };

  return (
    <form onSubmit={save} className="admin-panel">
      <h2>{title}</h2>
      <div className="admin-pages-form">
        {fields.map(({ key, rows, hint }) => {
          const { label, maxLength, optional, link } = TEXT_RULES[key];
          return (
            <TextField
              key={key}
              label={label}
              type={link ? "url" : "text"}
              rows={rows}
              hint={hint}
              maxLength={maxLength}
              required={!optional}
              value={form[key] ?? ""}
              onChange={(value) => change({ [key]: value })}
            />
          );
        })}
        {image && (
          <ImageField
            label={image.label}
            value={form[image.key] ?? ""}
            onChange={(src) => change({ [image.key]: src })}
            photos={photos}
          />
        )}
        {hasFieldPhotos && (
          <FieldPhotosField
            value={form.fieldPhotos ?? []}
            onChange={(update) =>
              setForm((current) => ({ ...current, fieldPhotos: update(current.fieldPhotos ?? []) }))
            }
          />
        )}
      </div>
      <FormEnd error={error} sending={sending} label="Enregistrer" />
    </form>
  );
}
