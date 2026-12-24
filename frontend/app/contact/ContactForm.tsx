"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import Select from "../components/fields/Select";
import DateField from "../components/fields/DateField";
import { PURPOSE_OPTIONS, TIME_OPTIONS, invalidFields } from "./form-fields";

const DEFAULT_SERVICE_ID = "mariage";
const OTHER_SERVICE = { value: "autre", label: "Autre projet" };

interface ContactFormProps {
  services: { id: string; title: string }[];
}

function FieldError({ id, errors }: { id: string; errors: Record<string, string> }) {
  if (!errors[id]) return null;
  return (
    <p id={`${id}-error`} className="field-error">
      {errors[id]}
    </p>
  );
}

export default function ContactForm({ services }: ContactFormProps) {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("service") ?? DEFAULT_SERVICE_ID;
  const requestedService = services.find(({ id }) => id === requestedId);
  // The title is sent, so that a message stays readable once its service is deleted
  const serviceOptions = [...services.map(({ title }) => ({ value: title, label: title })), OTHER_SERVICE];

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "devis",
    service: requestedService?.title ?? OTHER_SERVICE.value,
    date: "",
    time: "",
    message: "",
    honeypot: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    const found = invalidFields(e.currentTarget);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          data.error || "Une erreur est survenue lors de l'envoi."
        );
      }
    } catch {
      setErrorMessage("Impossible de joindre le serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const clearError = (e: FormEvent<HTMLFormElement>) => {
    const { id } = e.target as HTMLElement;
    if (errors[id]) setErrors({ ...errors, [id]: "" });
  };

  const errorProps = (id: string) =>
    errors[id] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};

  if (submitted) {
    return (
      <div className="form-success" id="contact-success" role="status">
        <h2 className="display-2">C’est envoyé, merci {formData.name}.</h2>
        <p>Nous vous recontactons sous 24 h ouvrées pour préparer votre projet.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onInput={clearError} id="contact-form" noValidate>
      {errorMessage && (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      )}

      {/* Honeypot field (hidden from normal users for anti-spam) */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="form-group">
        <label htmlFor="purpose" className="form-label">
          Nature de votre demande *
        </label>
        <Select
          id="purpose"
          value={formData.purpose}
          options={PURPOSE_OPTIONS}
          onChange={(purpose) => setFormData({ ...formData, purpose })}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Nom complet *
          </label>
          <input
            type="text"
            id="name"
            {...errorProps("name")}
            required
            placeholder="Ex. Koffi Mensah"
            className="form-input"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
          <FieldError id="name" errors={errors} />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email *
          </label>
          <input
            type="email"
            id="email"
            {...errorProps("email")}
            required
            placeholder="koffi@exemple.tg"
            className="form-input"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          <FieldError id="email" errors={errors} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Téléphone / WhatsApp *
          </label>
          <input
            type="tel"
            id="phone"
            {...errorProps("phone")}
            required
            placeholder="+228 90 12 34 56"
            maxLength={30}
            pattern="[0-9\s+\(\)\.\/\-]{6,30}"
            title="Chiffres, espaces et + ( ) - . uniquement"
            className="form-input"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
          <FieldError id="phone" errors={errors} />
        </div>

        <div className="form-group">
          <label htmlFor="service" className="form-label">
            Prestation concernée
          </label>
          <Select
            id="service"
            value={formData.service}
            options={serviceOptions}
            onChange={(service) => setFormData({ ...formData, service })}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date" className="form-label">
            Date envisagée (optionnel)
          </label>
          <DateField
            id="date"
            value={formData.date}
            onChange={(date) => setFormData({ ...formData, date })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="time" className="form-label">
            Heure envisagée (optionnel)
          </label>
          <Select
            id="time"
            value={formData.time}
            options={TIME_OPTIONS}
            onChange={(time) => setFormData({ ...formData, time })}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Détails de votre projet *
        </label>
        <textarea
          id="message"
          {...errorProps("message")}
          required
          rows={4}
          maxLength={5000}
          placeholder="Décrivez vos attentes, l'ambiance souhaitée, le lieu ou les dates clés..."
          className="form-textarea"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />
        <FieldError id="message" errors={errors} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary form-submit-btn"
        id="submit-contact"
      >
        {loading ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
      <p className="form-privacy">
        Vos coordonnées servent uniquement à répondre à votre demande.{" "}
        <Link href="/confidentialite">Comment nous les utilisons</Link>
      </p>
    </form>
  );
}
