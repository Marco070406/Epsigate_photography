"use client";

import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpToLine, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { resolveImageUrl, uploadImage } from "@/lib/api";
import { prepareLogo, type PreparedLogo } from "@/lib/logos";
import type { ClientLogo } from "@/lib/types";
import { adminFetch, errorMessage } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import { FormEnd, TextField } from "./fields";
import Modal from "./Modal";
import type { TabProps } from "./shared";

export default function LogosTab({ items, setItems }: TabProps<ClientLogo>) {
  const { notify, confirm, handleError } = useAdmin();
  const [editing, setEditing] = useState<ClientLogo | "new" | null>(null);

  const remove = async (client: ClientLogo) => {
    if (!(await confirm(`Retirer le logo « ${client.name} » du site ? Cette action est définitive.`))) return;
    try {
      await adminFetch(`/clients/${client.id}`, { method: "DELETE" });
      setItems((current) => current.filter(({ id }) => id !== client.id));
      notify("Logo retiré.");
    } catch (error) {
      handleError(error);
    }
  };

  const moveFirst = async (client: ClientLogo) => {
    try {
      await adminFetch(`/clients/${client.id}`, { method: "PUT", body: { moveFirst: true } });
      setItems((current) => [client, ...current.filter(({ id }) => id !== client.id)]);
      notify("Logo placé en premier.");
    } catch (error) {
      handleError(error);
    }
  };

  const onSaved = (saved: ClientLogo) => {
    setItems((current) =>
      current.some(({ id }) => id === saved.id)
        ? current.map((client) => (client.id === saved.id ? saved : client))
        : [...current, saved]
    );
    notify("Logo enregistré.");
  };

  return (
    <section>
      <div className="admin-title-row">
        <h1>Logos des clients</h1>
        <button type="button" className="btn btn-primary" onClick={() => setEditing("new")}>
          <Plus size={18} aria-hidden="true" /> Ajouter un logo
        </button>
      </div>
      <p className="admin-count" role="status">
        {items.length === 0
          ? "Aucun logo : le bandeau n'est pas affiché sur l'accueil."
          : `${items.length} logo${items.length > 1 ? "s" : ""}, dans l'ordre du bandeau de l'accueil.`}
      </p>
      <ul className="admin-photos">
        {items.map((client) => (
          <li key={client.id}>
            <div className="admin-photo admin-logo">
              <Image src={resolveImageUrl(client.src)} alt="" width={client.width} height={client.height} unoptimized />
            </div>
            <p className="admin-photo-name">{client.name}</p>
            <div className="admin-row-actions">
              <button type="button" className="admin-icon-btn" title="Modifier" aria-label={`Modifier ${client.name}`} onClick={() => setEditing(client)}>
                <Pencil size={18} />
              </button>
              <button type="button" className="admin-icon-btn" title="Placer en premier" aria-label={`Placer en premier ${client.name}`} onClick={() => moveFirst(client)}>
                <ArrowUpToLine size={18} />
              </button>
              <button type="button" className="admin-icon-btn" title="Retirer" aria-label={`Retirer ${client.name}`} onClick={() => remove(client)}>
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {editing && (
        <LogoForm client={editing === "new" ? null : editing} onSaved={onSaved} onClose={() => setEditing(null)} />
      )}
    </section>
  );
}

interface LogoFormProps {
  client: ClientLogo | null;
  onSaved: (client: ClientLogo) => void;
  onClose: () => void;
}

function LogoForm({ client, onSaved, onClose }: LogoFormProps) {
  const id = useId();
  const [name, setName] = useState(client?.name ?? "");
  const [logo, setLogo] = useState<(PreparedLogo & { preview: string }) | null>(null);
  const { sending, error, setError, submit } = useSubmit();

  const preview = logo?.preview;
  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setError("");
    try {
      const prepared = await prepareLogo(file);
      setLogo({ ...prepared, preview: URL.createObjectURL(prepared.file) });
    } catch (err) {
      setError(errorMessage(err));
    }
    input.value = ""; // The same file can be chosen again after an error
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!client && !logo) return setError("Choisissez le fichier du logo.");
    submit(async () => {
      const uploaded = logo && (await uploadImage(logo.file));
      if (uploaded && !uploaded.ok) throw new Error(uploaded.error);
      const body = { name, ...(logo && uploaded && { src: uploaded.url, width: logo.width, height: logo.height }) };
      onSaved(
        await (client
          ? adminFetch<ClientLogo>(`/clients/${client.id}`, { method: "PUT", body })
          : adminFetch<ClientLogo>("/clients", { method: "POST", body }))
      );
      onClose();
    });
  };

  const shown = logo ? { ...logo, src: logo.preview } : client;
  return (
    <Modal title={client ? "Modifier le logo" : "Ajouter un logo"} onClose={onClose}>
      <form onSubmit={save}>
        <div className="form-group">
          <span className="form-label">Logo</span>
          <div className="admin-image-field">
            {shown && (
              <div className="admin-image-preview admin-logo">
                <Image src={resolveImageUrl(shown.src)} alt="Logo choisi" width={shown.width} height={shown.height} unoptimized />
              </div>
            )}
            <div className="admin-image-actions">
              <input id={id} type="file" accept="image/*" className="admin-file" onChange={choose} disabled={sending} />
              <label htmlFor={id} className="btn btn-outline">
                <Upload size={18} aria-hidden="true" />
                {shown ? "Remplacer le logo" : "Choisir un logo"}
              </label>
              <p className="admin-hint">
                PNG, JPG, WebP ou SVG. Les bords vides sont coupés et la taille est ajustée automatiquement.
              </p>
            </div>
          </div>
        </div>
        <TextField label="Nom du client" required maxLength={255} value={name} onChange={setName} />
        <FormEnd error={error} sending={sending} label="Enregistrer" onCancel={onClose} />
      </form>
    </Modal>
  );
}
