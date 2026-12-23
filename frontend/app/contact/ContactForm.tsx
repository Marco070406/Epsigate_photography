"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";

/** Service ids of the "Services" page that differ from this form's options. */
const SERVICE_ALIASES: Record<string, string> = { "shooting-studio": "studio" };

export default function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "mariage";

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [today] = useState(() => new Date().toISOString().split("T")[0]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "devis",
    service: SERVICE_ALIASES[requestedService] ?? requestedService,
    date: "",
    time: "",
    message: "",
    honeypot: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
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

  if (submitted) {
    return (
      <div className="form-success" id="contact-success" role="status">
        <h2 className="display-2">C’est envoyé, merci {formData.name}.</h2>
        <p>Nous vous recontactons sous 24 h ouvrées pour préparer votre projet.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} id="contact-form">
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
        <select
          id="purpose"
          className="form-select"
          value={formData.purpose}
          onChange={(e) =>
            setFormData({ ...formData, purpose: e.target.value })
          }
        >
          <option value="devis">Demande de devis personnalisé</option>
          <option value="reservation">Réservation de séance photo</option>
          <option value="infos">Informations générales</option>
          <option value="partenariat">Partenariat & Presse</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Nom complet *
          </label>
          <input
            type="text"
            id="name"
            required
            placeholder="Ex. Koffi Mensah"
            className="form-input"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email *
          </label>
          <input
            type="email"
            id="email"
            required
            placeholder="koffi@exemple.tg"
            className="form-input"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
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
        </div>

        <div className="form-group">
          <label htmlFor="service" className="form-label">
            Prestation concernée
          </label>
          <select
            id="service"
            className="form-select"
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
          >
            <option value="studio">Shooting Photo (Studio & Extérieur)</option>
            <option value="mariage">Photographie de Mariage</option>
            <option value="mode">Photographie de Mode & Lookbook</option>
            <option value="portrait">Portrait Professionnel & Corporate</option>
            <option value="evenementiel">Couverture Événementielle</option>
            <option value="commercial">Photographie Produit & Packshot</option>
            <option value="retouche">Retouche & Post-Production</option>
            <option value="autre">Autre projet sur mesure</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date" className="form-label">
            Date envisagée (optionnel)
          </label>
          <input
            type="date"
            id="date"
            className="form-input"
            min={today}
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="time" className="form-label">
            Heure envisagée (optionnel)
          </label>
          <input
            type="time"
            id="time"
            className="form-input"
            value={formData.time}
            onChange={(e) =>
              setFormData({ ...formData, time: e.target.value })
            }
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Détails de votre projet *
        </label>
        <textarea
          id="message"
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
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary form-submit-btn"
        id="submit-contact"
      >
        {loading ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}
