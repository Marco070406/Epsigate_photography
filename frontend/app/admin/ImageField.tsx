"use client";

import { useId, useState, type ChangeEvent } from "react";
import { Upload } from "lucide-react";
import Photo from "../components/Photo";
import { imageProps, uploadImage } from "@/lib/api";
import { photoAlt } from "@/lib/portfolio-data";
import type { PortfolioItem } from "@/lib/types";

/** HEIC is converted in the browser (see lib/api.ts) */
export const IMAGE_TYPES = "image/*,.heic,.heif";

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (src: string) => void;
  /** Lets the admin pick one of these photos instead of sending a file. */
  photos?: PortfolioItem[];
}

export default function ImageField({ label, value, onChange, photos }: ImageFieldProps) {
  const inputId = useId();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [picking, setPicking] = useState(false);

  const send = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setSending(true);
    setError("");
    const result = await uploadImage(file);
    if (result.ok && result.url) onChange(result.url);
    else setError(result.error || "La photo n'a pas pu être envoyée.");
    setSending(false);
    input.value = ""; // The same file can be chosen again after an error
  };

  return (
    <div className="form-group">
      <span className="form-label">{label}</span>
      <div className="admin-image-field">
        {value && (
          <div className="admin-image-preview">
            <Photo {...imageProps(value)} alt="Photo choisie" fill sizes="260px" />
          </div>
        )}
        <div className="admin-image-actions">
          <input
            id={inputId}
            type="file"
            accept={IMAGE_TYPES}
            className="admin-file"
            onChange={send}
            disabled={sending}
          />
          <label htmlFor={inputId} className="btn btn-outline">
            <Upload size={18} aria-hidden="true" />
            {sending ? "Envoi en cours…" : value ? "Remplacer la photo" : "Choisir une photo"}
          </label>
          {photos && (
            <button
              type="button"
              className="admin-link"
              onClick={() => setPicking(!picking)}
              aria-expanded={picking}
            >
              {picking ? "Fermer le portfolio" : "Prendre dans le portfolio"}
            </button>
          )}
          <p className="admin-hint">JPG, PNG, WebP ou HEIC. Les grandes photos sont allégées automatiquement.</p>
        </div>
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}
      {picking && photos && (
        <div className="admin-picker-grid">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              aria-label={photoAlt(photo)}
              aria-pressed={photo.src === value}
              onClick={() => {
                onChange(photo.src);
                setPicking(false);
              }}
            >
              <Photo {...imageProps(photo.src)} alt="" fill sizes="110px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
