"use client";

import { useId, useState, type ChangeEvent } from "react";
import { ArrowLeft, ArrowRight, Trash2, Upload } from "lucide-react";
import Photo from "../components/Photo";
import { imageProps, uploadImage } from "@/lib/api";
import { MAX_FIELD_PHOTOS, type FieldPhoto } from "@/lib/site-texts";
import { IMAGE_TYPES } from "./ImageField";
import { moveItem } from "./shared";

interface FieldPhotosFieldProps {
  value: FieldPhoto[];
  /** Receives the change to make: a photo can arrive after other edits. */
  onChange: (update: (photos: FieldPhoto[]) => FieldPhoto[]) => void;
}

/** The strip of the À propos page: add, describe, move and remove its photos. */
export default function FieldPhotosField({ value, onChange }: FieldPhotosFieldProps) {
  const inputId = useId();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const isFull = value.length >= MAX_FIELD_PHOTOS;

  const add = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setSending(true);
    setError("");
    const { ok, url, error: reason } = await uploadImage(file);
    if (ok && url) onChange((photos) => [...photos, { src: url, alt: "" }]);
    else setError(reason || "La photo n'a pas pu être envoyée.");
    setSending(false);
    input.value = ""; // The same file can be chosen again after an error
  };

  const describe = (index: number, alt: string) =>
    onChange((photos) => photos.map((photo, place) => (place === index ? { ...photo, alt } : photo)));

  return (
    <div className="form-group" role="group" aria-labelledby={`${inputId}-label`}>
      <span className="form-label" id={`${inputId}-label`}>Photos de l&apos;équipe sur le terrain</span>
      <ol className="admin-strip">
        {value.map((photo, index) => {
          const place = `la photo ${index + 1}`;
          return (
            <li key={`${index} ${photo.src}`}>
              <div className="admin-photo">
                <Photo {...imageProps(photo.src)} alt="" fill sizes="220px" />
              </div>
              <input
                className="form-input"
                aria-label={`Description de ${place}`}
                placeholder="Que montre la photo ?"
                maxLength={255}
                value={photo.alt}
                onChange={(event) => describe(index, event.target.value)}
              />
              <div className="admin-row-actions">
                <button type="button" className="admin-icon-btn" title="Avancer" aria-label={`Avancer ${place}`} disabled={index === 0} onClick={() => onChange((photos) => moveItem(photos, index, -1))}>
                  <ArrowLeft size={18} />
                </button>
                <button type="button" className="admin-icon-btn" title="Reculer" aria-label={`Reculer ${place}`} disabled={index === value.length - 1} onClick={() => onChange((photos) => moveItem(photos, index, 1))}>
                  <ArrowRight size={18} />
                </button>
                <button type="button" className="admin-icon-btn" title="Retirer" aria-label={`Retirer ${place}`} onClick={() => onChange((photos) => photos.filter((_, other) => other !== index))}>
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      <input id={inputId} type="file" accept={IMAGE_TYPES} className="admin-file" onChange={add} disabled={sending || isFull} />
      <label htmlFor={inputId} className="btn btn-outline">
        <Upload size={18} aria-hidden="true" />
        {sending ? "Envoi en cours…" : "Ajouter une photo"}
      </label>
      <p className="admin-hint">
        {isFull ? `${MAX_FIELD_PHOTOS} photos au maximum : retirez-en une pour en ajouter.` : `${MAX_FIELD_PHOTOS} photos au maximum.`}{" "}
        Les changements apparaissent sur le site après « Enregistrer ».
      </p>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}
