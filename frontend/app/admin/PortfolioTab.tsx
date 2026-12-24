"use client";

import { useDeferredValue, useId, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpToLine, Pencil, Trash2, Upload } from "lucide-react";
import Photo from "../components/Photo";
import Select from "../components/fields/Select";
import { imageProps, uploadImage } from "@/lib/api";
import { isListedLast } from "@/lib/photos";
import { photoAlt } from "@/lib/portfolio-data";
import { PORTFOLIO_CATEGORIES, type Category, type PortfolioItem } from "@/lib/types";
import { adminFetch, SessionExpiredError } from "./adminApi";
import { useAdmin, useSubmit } from "./AdminContext";
import { FormEnd, TextField } from "./fields";
import ImageField, { IMAGE_TYPES } from "./ImageField";
import Modal from "./Modal";
import { matches, type TabProps } from "./shared";

const BATCH = 24;
const CATEGORY_OPTIONS = PORTFOLIO_CATEGORIES.map((name) => ({ value: name, label: name }));

export default function PortfolioTab({ items, setItems }: TabProps<PortfolioItem>) {
  const { notify, confirm, handleError } = useAdmin();
  const [category, setCategory] = useState<Category>("Tous");
  const [search, setSearch] = useState("");
  const [shown, setShown] = useState(BATCH);
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [adding, setAdding] = useState(false);
  const words = useDeferredValue(search);

  const filterOptions = [
    { value: "Tous", label: `Toutes les catégories (${items.length})` },
    ...PORTFOLIO_CATEGORIES.map((name) => ({
      value: name,
      label: `${name} (${items.filter((photo) => photo.category === name).length})`,
    })),
  ];
  const inSiteOrder = [...items.filter((photo) => !isListedLast(photo)), ...items.filter(isListedLast)];
  const found = inSiteOrder.filter(
    (photo) =>
      (category === "Tous" || photo.category === category) &&
      matches(words, photo.title, photo.category, photo.description, photoAlt(photo))
  );

  const remove = async (photo: PortfolioItem) => {
    if (!(await confirm(`Retirer « ${photoAlt(photo)} » du portfolio ? Cette action est définitive.`))) return;
    try {
      await adminFetch(`/portfolio/${photo.id}`, { method: "DELETE" });
      setItems((current) => current.filter(({ id }) => id !== photo.id));
      notify("Photo retirée.");
    } catch (error) {
      handleError(error);
    }
  };

  const moveFirst = async (photo: PortfolioItem) => {
    try {
      const saved = await adminFetch<PortfolioItem>(`/portfolio/${photo.id}`, { method: "PUT", body: { moveFirst: true } });
      setItems((current) => [saved, ...current.filter(({ id }) => id !== photo.id)]);
      notify("Photo placée en premier.");
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <section>
      <div className="admin-title-row">
        <h1>Portfolio</h1>
        <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
          <Upload size={18} aria-hidden="true" /> Ajouter des photos
        </button>
      </div>
      <div className="admin-filters">
        <input
          type="search"
          className="form-input"
          placeholder="Rechercher une photo"
          aria-label="Rechercher une photo"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setShown(BATCH);
          }}
        />
        <Select
          value={category}
          options={filterOptions}
          aria-label="Catégorie"
          onChange={(value) => {
            setCategory(value as Category);
            setShown(BATCH);
          }}
        />
      </div>

      <p className="admin-count" role="status">
        {found.length === 0
          ? "Aucune photo ne correspond. Essayez un autre mot ou une autre catégorie."
          : `${found.length} photo${found.length > 1 ? "s" : ""}, dans l'ordre du site.`}
      </p>
      <ul className="admin-photos">
        {found.slice(0, shown).map((photo) => (
          <li key={photo.id}>
            <div className="admin-photo">
              <Photo
                {...imageProps(photo.src)}
                alt=""
                fill
                sizes="(max-width: 640px) 46vw, 240px"
              />
            </div>
            <p className="admin-photo-name">{photoAlt(photo)}</p>
            <p className="admin-muted">{photo.category}</p>
            <div className="admin-row-actions">
              <button type="button" className="admin-icon-btn" title="Modifier" aria-label={`Modifier ${photoAlt(photo)}`} onClick={() => setEditing(photo)}>
                <Pencil size={18} />
              </button>
              <button type="button" className="admin-icon-btn" title="Placer en premier" aria-label={`Placer en premier ${photoAlt(photo)}`} onClick={() => moveFirst(photo)}>
                <ArrowUpToLine size={18} />
              </button>
              <button type="button" className="admin-icon-btn" title="Retirer" aria-label={`Retirer ${photoAlt(photo)}`} onClick={() => remove(photo)}>
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {found.length > shown && (
        <button type="button" className="btn btn-outline admin-more" onClick={() => setShown(shown + BATCH)}>
          Voir plus de photos
        </button>
      )}

      {adding && (
        <AddPhotos
          initialCategory={category === "Tous" ? "Mariage" : category}
          onAdded={(photo) => setItems((current) => [photo, ...current])}
          onClose={() => setAdding(false)}
        />
      )}
      {editing && (
        <EditPhoto
          photo={editing}
          onSaved={(saved) => {
            setItems((current) => current.map((photo) => (photo.id === saved.id ? saved : photo)));
            notify("Photo enregistrée.");
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}

interface AddPhotosProps {
  initialCategory: Category;
  onAdded: (photo: PortfolioItem) => void;
  onClose: () => void;
}

function AddPhotos({ initialCategory, onAdded, onClose }: AddPhotosProps) {
  const { notify, handleError } = useAdmin();
  const id = useId();
  const [files, setFiles] = useState<File[]>([]);
  const [category, setCategory] = useState<string>(initialCategory);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);

  const sendOne = async (file: File) => {
    const uploaded = await uploadImage(file);
    if (!uploaded.ok) throw new Error(uploaded.error);
    const body = { title: title.trim() || category, category, description, src: uploaded.url };
    onAdded(await adminFetch<PortfolioItem>("/portfolio", { method: "POST", body }));
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (files.length === 0) {
      setErrors(["Choisissez au moins une photo."]);
      return;
    }
    setErrors([]);
    const failed: { file: File; reason: string }[] = [];
    // One at a time, last file first: the site then shows them in the chosen order
    for (const [index, file] of files.toReversed().entries()) {
      setProgress(index + 1);
      try {
        await sendOne(file);
      } catch (error) {
        if (error instanceof SessionExpiredError) return handleError(error);
        failed.unshift({ file, reason: error instanceof Error ? error.message : "envoi impossible" });
      }
    }
    setProgress(0);
    const added = files.length - failed.length;
    if (added > 0) notify(added > 1 ? `${added} photos ajoutées.` : "Photo ajoutée.");
    if (failed.length === 0) return onClose();
    setFiles(failed.map(({ file }) => file)); // Ready to be sent again, without duplicates
    setErrors(failed.map(({ file, reason }) => `${file.name} : ${reason}`));
  };

  const chooseFiles = (event: ChangeEvent<HTMLInputElement>) => {
    setFiles(Array.from(event.target.files ?? []));
    setErrors([]);
    event.target.value = "";
  };

  const sending = progress > 0;
  return (
    <Modal title="Ajouter des photos" onClose={() => !sending && onClose()}>
      <form onSubmit={send}>
        <div className="form-group">
          <input id={`${id}-files`} type="file" multiple accept={IMAGE_TYPES} className="admin-file" onChange={chooseFiles} disabled={sending} />
          <label htmlFor={`${id}-files`} className="btn btn-outline">
            <Upload size={18} aria-hidden="true" />
            {files.length === 0 ? "Choisir les photos" : "Changer la sélection"}
          </label>
          <p className="admin-hint">
            {files.length === 0
              ? "Une ou plusieurs photos, en JPG, PNG, WebP ou HEIC."
              : files.map((file) => file.name).join(", ")}
          </p>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor={`${id}-category`}>Catégorie</label>
          <Select id={`${id}-category`} value={category} options={CATEGORY_OPTIONS} onChange={setCategory} />
        </div>
        <TextField label="Titre" value={title} onChange={setTitle} maxLength={255} hint="Facultatif. Sans titre, le nom de la catégorie est utilisé." />
        <TextField label="Description" value={description} onChange={setDescription} rows={3} hint="Facultatif. Elle s'affiche quand on ouvre la photo." />
        {errors.length > 0 && (
          <div className="form-error" role="alert">
            {errors.map((text) => <p key={text}>{text}</p>)}
          </div>
        )}
        <div className="admin-form-actions">
          <button type="button" className="btn btn-outline" onClick={onClose} disabled={sending}>Annuler</button>
          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending
              ? `Envoi ${progress} sur ${files.length}…`
              : files.length > 1 ? `Ajouter ${files.length} photos` : "Ajouter"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

interface EditPhotoProps {
  photo: PortfolioItem;
  onSaved: (photo: PortfolioItem) => void;
  onClose: () => void;
}

function EditPhoto({ photo, onSaved, onClose }: EditPhotoProps) {
  const id = useId();
  const [form, setForm] = useState({
    src: photo.src,
    title: photo.title,
    category: photo.category as string,
    description: photo.description ?? "",
  });
  const { sending, error, submit } = useSubmit();

  const save = (event: FormEvent) => {
    event.preventDefault();
    submit(async () => {
      onSaved(await adminFetch<PortfolioItem>(`/portfolio/${photo.id}`, { method: "PUT", body: form }));
      onClose();
    });
  };

  return (
    <Modal title="Modifier la photo" onClose={onClose}>
      <form onSubmit={save}>
        <ImageField label="Photo" value={form.src} onChange={(src) => setForm((current) => ({ ...current, src }))} />
        <TextField label="Titre" required maxLength={255} value={form.title} onChange={(title) => setForm({ ...form, title })} />
        <div className="form-group">
          <label className="form-label" htmlFor={id}>Catégorie</label>
          <Select id={id} value={form.category} options={CATEGORY_OPTIONS} onChange={(category) => setForm({ ...form, category })} />
        </div>
        <TextField label="Description" rows={4} value={form.description} onChange={(description) => setForm({ ...form, description })} hint="Elle s'affiche quand on ouvre la photo." />
        <FormEnd error={error} sending={sending} label="Enregistrer" onCancel={onClose} />
      </form>
    </Modal>
  );
}
