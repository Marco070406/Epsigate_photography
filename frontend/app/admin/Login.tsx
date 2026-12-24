"use client";

import { useState, type FormEvent } from "react";
import { API_BASE_URL, saveAdminToken } from "@/lib/api";
import FullLoadLink from "../components/FullLoadLink";
import { TextField } from "./fields";

interface LoginProps {
  /** Why the admin is asked to log in again. */
  notice: string;
  onLoggedIn: () => void;
}

export default function Login({ notice, onLoggedIn }: LoginProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(notice);
  const [sending, setSending] = useState(false);

  const logIn = async (event: FormEvent) => {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const json = await response.json().catch(() => ({}));
      if (response.ok && json.token) {
        saveAdminToken(json.token);
        onLoggedIn();
        return;
      }
      setError(json.error || "La connexion a échoué. Réessayez dans un instant.");
    } catch {
      setError("Connexion impossible. Vérifiez votre accès à Internet, puis réessayez.");
    }
    setSending(false);
  };

  return (
    <form className="admin-login" onSubmit={logIn}>
      <h1>Administration</h1>
      <p className="admin-muted">Epsigate Photography</p>
      <TextField label="Code d'accès" type="password" required autoComplete="current-password" value={code} onChange={setCode} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending ? "Vérification…" : "Entrer"}
      </button>
      <FullLoadLink href="/" className="admin-link">Retour au site</FullLoadLink>
    </form>
  );
}
