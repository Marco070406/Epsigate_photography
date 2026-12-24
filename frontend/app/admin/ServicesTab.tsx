"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Photo from "../components/Photo";
import { imageProps } from "@/lib/api";
import type { PortfolioItem, ServiceItem } from "@/lib/types";
import { adminFetch } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import { FormEnd, TextField } from "./fields";
import ImageField from "./ImageField";
import Modal from "./Modal";
import type { TabProps } from "./shared";

interface ServicesTabProps extends TabProps<ServiceItem> {
  photos: PortfolioItem[];
}

export default function ServicesTab({ items, setItems, photos }: ServicesTabProps) {
  const { notify, confirm, handleError } = useAdmin();
  const [editing, setEditing] = useState<ServiceItem | "new" | null>(null);

  const remove = async (service: ServiceItem) => {
    if (!(await confirm(`Supprimer le service « ${service.title} » ? Cette action est définitive.`))) return;
    try {
      await adminFetch(`/services/${service.id}`, { method: "DELETE" });
      setItems((current) => current.filter(({ id }) => id !== service.id));
      notify("Service supprimé.");
    } catch (error) {
      handleError(error);
    }
  };

  const onSaved = (saved: ServiceItem) => {
    setItems((current) =>
      current.some(({ id }) => id === saved.id)
        ? current.map((service) => (service.id === saved.id ? saved : service))
        : [...current, saved]
    );
    notify("Service enregistré.");
  };

  return (
    <section>
      <div className="admin-title-row">
        <h1>Services</h1>
        <button type="button" className="btn btn-primary" onClick={() => setEditing("new")}>
          <Plus size={18} aria-hidden="true" /> Ajouter un service
        </button>
      </div>
      <ul className="admin-list">
        {items.map((service) => (
          <li key={service.id}>
            <div className="admin-thumb">
              <Photo {...imageProps(service.image)} alt="" fill sizes="120px" />
            </div>
            <div>
              <h2>{service.title}</h2>
              {service.description && <p className="admin-muted admin-clamp">{service.description}</p>}
              <p className="admin-muted">
                {service.advantages.length === 0
                  ? "Aucun avantage"
                  : `${service.advantages.length} avantage${service.advantages.length > 1 ? "s" : ""}`}
              </p>
            </div>
            <div className="admin-row-actions">
              <button type="button" className="admin-icon-btn" title="Modifier" aria-label={`Modifier ${service.title}`} onClick={() => setEditing(service)}>
                <Pencil size={18} />
              </button>
              <button type="button" className="admin-icon-btn" title="Supprimer" aria-label={`Supprimer ${service.title}`} onClick={() => remove(service)}>
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {editing && (
        <ServiceForm
          service={editing === "new" ? null : editing}
          photos={photos}
          onSaved={onSaved}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}

interface ServiceFormProps {
  service: ServiceItem | null;
  photos: PortfolioItem[];
  onSaved: (service: ServiceItem) => void;
  onClose: () => void;
}

function ServiceForm({ service, photos, onSaved, onClose }: ServiceFormProps) {
  const [form, setForm] = useState({
    title: service?.title ?? "",
    image: service?.image ?? "",
    description: service?.description ?? "",
    advantages: service?.advantages.join("\n") ?? "",
  });
  const { sending, error, submit } = useSubmit();

  const save = (event: FormEvent) => {
    event.preventDefault();
    submit(async () => {
      const body = { ...form, advantages: form.advantages.split("\n") };
      onSaved(
        await (service
          ? adminFetch<ServiceItem>(`/services/${service.id}`, { method: "PUT", body })
          : adminFetch<ServiceItem>("/services", { method: "POST", body }))
      );
      onClose();
    });
  };

  return (
    <Modal title={service ? "Modifier le service" : "Ajouter un service"} onClose={onClose}>
      <form onSubmit={save}>
        <TextField label="Titre" required maxLength={255} value={form.title} onChange={(title) => setForm({ ...form, title })} />
        <ImageField label="Photo" photos={photos} value={form.image} onChange={(image) => setForm((current) => ({ ...current, image }))} />
        <TextField label="Description" rows={4} value={form.description} onChange={(description) => setForm({ ...form, description })} />
        <TextField label="Avantages" rows={5} hint="Un avantage par ligne." value={form.advantages} onChange={(advantages) => setForm({ ...form, advantages })} />
        <FormEnd error={error} sending={sending} label="Enregistrer" onCancel={onClose} />
      </form>
    </Modal>
  );
}
