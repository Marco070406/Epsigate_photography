"use client";

import { useId, type HTMLInputTypeAttribute } from "react";

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: HTMLInputTypeAttribute;
  hint?: string;
  required?: boolean;
  /** Shows a text area of this many lines. */
  rows?: number;
  maxLength?: number;
  autoComplete?: string;
}

export function TextField({ label, value, onChange, type = "text", hint, rows, ...rest }: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      {rows ? (
        <textarea
          id={id}
          className="form-textarea"
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hintId}
          {...rest}
        />
      ) : (
        <input
          id={id}
          className="form-input"
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hintId}
          {...rest}
        />
      )}
      {hint && <p id={hintId} className="admin-hint">{hint}</p>}
    </div>
  );
}

interface FormEndProps {
  error: string;
  sending: boolean;
  label: string;
  onCancel?: () => void;
}

/** Error and buttons at the bottom of a form. */
export function FormEnd({ error, sending, label, onCancel }: FormEndProps) {
  return (
    <>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="admin-form-actions">
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>Annuler</button>
        )}
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? "Enregistrement…" : label}
        </button>
      </div>
    </>
  );
}
