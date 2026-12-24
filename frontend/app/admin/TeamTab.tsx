"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Photo from "../components/Photo";
import { imageProps } from "@/lib/api";
import { EXAMPLE_TEAM_NAMES } from "@/lib/site-data";
import type { TeamMember } from "@/lib/types";
import { adminFetch } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import { FormEnd, TextField } from "./fields";
import ImageField from "./ImageField";
import Modal from "./Modal";
import type { TabProps } from "./shared";

export default function TeamTab({ items, setItems }: TabProps<TeamMember>) {
  const { notify, confirm, handleError } = useAdmin();
  const [editing, setEditing] = useState<TeamMember | "new" | null>(null);

  const remove = async (member: TeamMember) => {
    if (!(await confirm(`Supprimer ${member.name} de l'équipe ? Cette action est définitive.`))) return;
    try {
      await adminFetch(`/team/${member.id}`, { method: "DELETE" });
      setItems((current) => current.filter(({ id }) => id !== member.id));
      notify("Membre supprimé.");
    } catch (error) {
      handleError(error);
    }
  };

  const onSaved = (saved: TeamMember) => {
    setItems((current) =>
      current.some(({ id }) => id === saved.id)
        ? current.map((member) => (member.id === saved.id ? saved : member))
        : [...current, saved]
    );
    notify("Membre enregistré.");
  };

  return (
    <section>
      <div className="admin-title-row">
        <h1>Équipe</h1>
        <button type="button" className="btn btn-primary" onClick={() => setEditing("new")}>
          <Plus size={18} aria-hidden="true" /> Ajouter un membre
        </button>
      </div>
      <p className="admin-count">L&apos;équipe s&apos;affiche sur la page À propos.</p>
      <ul className="admin-list">
        {items.map((member) => (
          <li key={member.id}>
            <div className="admin-thumb">
              {member.photo ? (
                <Photo {...imageProps(member.photo)} alt="" fill sizes="120px" />
              ) : (
                <span aria-hidden="true">{member.initials}</span>
              )}
            </div>
            <div>
              <h2>{member.name}</h2>
              <p className="admin-muted">{member.role}</p>
              {EXAMPLE_TEAM_NAMES.includes(member.name) && (
                <p className="admin-muted">
                  Exemple, non affiché sur le site. Remplacez-le par une vraie personne ou supprimez-le.
                </p>
              )}
            </div>
            <div className="admin-row-actions">
              <button type="button" className="admin-icon-btn" title="Modifier" aria-label={`Modifier ${member.name}`} onClick={() => setEditing(member)}>
                <Pencil size={18} />
              </button>
              <button type="button" className="admin-icon-btn" title="Supprimer" aria-label={`Supprimer ${member.name}`} onClick={() => remove(member)}>
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {editing && (
        <MemberForm member={editing === "new" ? null : editing} onSaved={onSaved} onClose={() => setEditing(null)} />
      )}
    </section>
  );
}

const initialsOf = (name: string): string =>
  name.trim().split(/\s+/).map((word) => word[0]).join("").toUpperCase();

interface MemberFormProps {
  member: TeamMember | null;
  onSaved: (member: TeamMember) => void;
  onClose: () => void;
}

function MemberForm({ member, onSaved, onClose }: MemberFormProps) {
  const [form, setForm] = useState({
    name: member?.name ?? "",
    role: member?.role ?? "",
    bio: member?.bio ?? "",
    photo: member?.photo ?? "",
  });
  const { sending, error, submit } = useSubmit();

  const save = (event: FormEvent) => {
    event.preventDefault();
    submit(async () => {
      const body = { ...form, initials: initialsOf(form.name) };
      onSaved(
        await (member
          ? adminFetch<TeamMember>(`/team/${member.id}`, { method: "PUT", body })
          : adminFetch<TeamMember>("/team", { method: "POST", body }))
      );
      onClose();
    });
  };

  return (
    <Modal title={member ? "Modifier le membre" : "Ajouter un membre"} onClose={onClose}>
      <form onSubmit={save}>
        <TextField label="Nom" required maxLength={255} value={form.name} onChange={(name) => setForm({ ...form, name })} />
        <TextField label="Rôle" required maxLength={255} value={form.role} onChange={(role) => setForm({ ...form, role })} />
        <ImageField label="Photo" value={form.photo} onChange={(photo) => setForm((current) => ({ ...current, photo }))} />
        <TextField label="Présentation" rows={4} value={form.bio} onChange={(bio) => setForm({ ...form, bio })} />
        <FormEnd error={error} sending={sending} label="Enregistrer" onCancel={onClose} />
      </form>
    </Modal>
  );
}
