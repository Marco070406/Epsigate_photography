"use client";

import { useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";
import Select from "../components/fields/Select";
import { PURPOSE_OPTIONS, SERVICE_OPTIONS } from "../contact/form-fields";
import { telUrl, whatsappUrl } from "@/lib/site-data";
import type { MessageItem, MessageStatus } from "@/lib/types";
import { adminFetch } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import { TextField } from "./fields";
import Modal from "./Modal";
import { matches, type TabProps } from "./shared";

const STATUS_OPTIONS: { value: MessageStatus; label: string }[] = [
  { value: "nouveau", label: "Nouveau" },
  { value: "traité", label: "Traité" },
  { value: "archivé", label: "Archivé" },
];

const labelOf = (options: readonly { value: string; label: string }[], value: string): string =>
  options.find((option) => option.value === value)?.label ?? value;

const formatDay = (day: string): string =>
  new Date(day).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export default function MessagesTab({ items, setItems }: TabProps<MessageItem>) {
  const { notify, confirm, handleError } = useAdmin();
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const opened = items.find(({ id }) => id === openId);

  const count = (value: MessageStatus) => items.filter((message) => message.status === value).length;
  const filterOptions = [
    { value: "all", label: `Tous les messages (${items.length})` },
    { value: "nouveau", label: `Nouveaux (${count("nouveau")})` },
    { value: "traité", label: `Traités (${count("traité")})` },
    { value: "archivé", label: `Archivés (${count("archivé")})` },
  ];
  const found = items.filter(
    (message) =>
      (status === "all" || message.status === status) &&
      matches(search, message.name, message.email, message.phone, message.message, labelOf(SERVICE_OPTIONS, message.service))
  );

  const showStatus = (id: string, next: MessageStatus) =>
    setItems((current) => current.map((message) => (message.id === id ? { ...message, status: next } : message)));

  const changeStatus = async (id: string, next: MessageStatus) => {
    try {
      await adminFetch(`/messages/${id}`, { method: "PATCH", body: { status: next } });
      showStatus(id, next);
      notify("Statut enregistré.");
    } catch (error) {
      setOpenId(null); // The error shows on the page, behind this window
      handleError(error);
    }
  };

  const remove = async (message: MessageItem) => {
    if (!(await confirm(`Supprimer le message de ${message.name} ? Cette action est définitive.`))) return;
    setOpenId(null);
    try {
      await adminFetch(`/messages/${message.id}`, { method: "DELETE" });
      setItems((current) => current.filter(({ id }) => id !== message.id));
      notify("Message supprimé.");
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <section>
      <div className="admin-title-row">
        <h1>Messages</h1>
      </div>
      <div className="admin-filters">
        <input
          type="search"
          className="form-input"
          placeholder="Rechercher un message"
          aria-label="Rechercher un message"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select value={status} options={filterOptions} onChange={setStatus} aria-label="Statut" />
      </div>

      {found.length === 0 && (
        <p className="admin-count">
          {items.length === 0
            ? "Aucun message pour le moment. Les demandes du formulaire de contact arrivent ici."
            : "Aucun message ne correspond à cette recherche."}
        </p>
      )}
      <ul className="admin-messages">
        {found.map((message) => (
          <li key={message.id}>
            <button type="button" onClick={() => setOpenId(message.id)}>
              <span className="admin-message-head">
                <strong>{message.name}</strong>
                <span className={`admin-status${message.status === "nouveau" ? " is-new" : ""}`}>
                  {labelOf(STATUS_OPTIONS, message.status)}
                </span>
              </span>
              <span className="admin-muted">
                {labelOf(SERVICE_OPTIONS, message.service)}, reçu le {formatDay(message.createdAt)}
              </span>
              <span className="admin-message-text">{message.message}</span>
            </button>
          </li>
        ))}
      </ul>

      {opened && (
        <Modal title={opened.name} onClose={() => setOpenId(null)}>
          <dl className="admin-details">
            <dt>Demande</dt>
            <dd>{labelOf(PURPOSE_OPTIONS, opened.purpose)}</dd>
            <dt>Service</dt>
            <dd>{labelOf(SERVICE_OPTIONS, opened.service)}</dd>
            {opened.date && (
              <>
                <dt>Date souhaitée</dt>
                <dd>{formatDay(opened.date)}{opened.time && ` à ${opened.time.replace(":", " h ")}`}</dd>
              </>
            )}
            <dt>Téléphone</dt>
            <dd><a href={telUrl(opened.phone)}>{opened.phone}</a></dd>
            <dt>Email</dt>
            <dd><a href={`mailto:${opened.email}`}>{opened.email}</a></dd>
          </dl>
          <p className="admin-message-body">{opened.message}</p>
          <div className="form-group">
            <span className="form-label">Statut</span>
            <Select
              value={opened.status}
              options={STATUS_OPTIONS}
              onChange={(next) => changeStatus(opened.id, next as MessageStatus)}
              aria-label="Statut du message"
            />
          </div>
          <Reply
            key={opened.id}
            message={opened}
            onSent={() => {
              showStatus(opened.id, "traité");
              setOpenId(null);
              notify(`Réponse envoyée à ${opened.email}.`);
            }}
          />
          <button type="button" className="admin-link" onClick={() => remove(opened)}>
            <Trash2 size={16} aria-hidden="true" /> Supprimer ce message
          </button>
        </Modal>
      )}
    </section>
  );
}

function Reply({ message, onSent }: { message: MessageItem; onSent: () => void }) {
  const [text, setText] = useState("");
  const { sending, error, submit } = useSubmit();

  const send = (event: FormEvent) => {
    event.preventDefault();
    submit(async () => {
      await adminFetch(`/messages/${message.id}/reply`, { method: "POST", body: { replyText: text } });
      onSent();
    });
  };

  return (
    <form onSubmit={send}>
      <TextField label="Répondre par email" rows={5} required value={text} onChange={setText} hint={`Envoyé à ${message.email}. Le message passe ensuite en « Traité ».`} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="admin-form-actions">
        <a className="btn btn-outline" href={whatsappUrl(message.phone)} target="_blank" rel="noopener noreferrer">
          Écrire sur WhatsApp
        </a>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? "Envoi…" : "Envoyer l'email"}
        </button>
      </div>
    </form>
  );
}
