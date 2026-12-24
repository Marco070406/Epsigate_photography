"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { flushSync } from "react-dom";
import Photo from "./Photo";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PORTFOLIO_CATEGORIES, type Category } from "@/lib/types";
import { imageProps } from "@/lib/api";
import { DEFAULT_PORTFOLIO, photoAlt, photoRatio } from "@/lib/portfolio-data";
import { useApiData } from "@/lib/useApiData";

const CATEGORIES: Category[] = ["Tous", ...PORTFOLIO_CATEGORIES];

/** view-transition-name shared by a thumbnail and its enlarged version */
const ACTIVE_PHOTO = "active-photo";

export function toCategory(value: string | null): Category {
  return CATEGORIES.find((category) => category === value) ?? "Tous";
}

/** Applies a state change as a view transition where the browser supports it. */
function withTransition(update: () => void, cleanup: () => void = () => {}): void {
  if (!document.startViewTransition) {
    update();
    cleanup();
    return;
  }
  const transition = document.startViewTransition(() => flushSync(update));
  // Rejected when a newer transition replaces this one: nothing to report
  transition.finished.then(cleanup, cleanup);
}

interface GalleryProps {
  initialCategory: Category;
}

export default function Gallery({ initialCategory }: GalleryProps) {
  const items = useApiData("/portfolio", DEFAULT_PORTFOLIO);
  const [category, setCategory] = useState(initialCategory);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const photos = category === "Tous" ? items : items.filter((item) => item.category === category);
  const current = openIndex === null ? null : photos[openIndex];
  const isOpen = Boolean(current);

  // <dialog> handles the focus trap, Escape and returning focus
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog?.open) dialog?.showModal();
    if (!isOpen && dialog?.open) dialog.close();
  }, [isOpen]);

  const thumbnailAt = (index: number) =>
    gridRef.current?.querySelectorAll<HTMLElement>(".photo-button")[index];

  const chooseCategory = (next: Category) => {
    const grid = gridRef.current;
    grid?.classList.add("is-sorting");
    withTransition(
      () => setCategory(next),
      () => grid?.classList.remove("is-sorting")
    );
    const query = next === "Tous" ? "" : `?categorie=${encodeURIComponent(next)}`;
    window.history.replaceState(null, "", `/portfolio${query}`);
  };

  const openPhoto = (index: number) => {
    const thumbnail = thumbnailAt(index);
    thumbnail?.style.setProperty("view-transition-name", ACTIVE_PHOTO);
    withTransition(() => {
      thumbnail?.style.removeProperty("view-transition-name");
      setOpenIndex(index);
    });
  };

  const closePhoto = () => {
    if (openIndex === null) return;
    const thumbnail = thumbnailAt(openIndex);
    withTransition(
      () => {
        thumbnail?.style.setProperty("view-transition-name", ACTIVE_PHOTO);
        setOpenIndex(null);
      },
      () => thumbnail?.style.removeProperty("view-transition-name")
    );
  };

  const step = (offset: number) =>
    setOpenIndex((index) =>
      index === null ? null : (index + offset + photos.length) % photos.length
    );

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filtrer les photos">
        {CATEGORIES.map((name) => (
          <button
            key={name}
            type="button"
            className="gallery-filter"
            aria-pressed={name === category}
            onClick={() => chooseCategory(name)}
          >
            {name === "Tous" ? "Tout voir" : name}
          </button>
        ))}
      </div>

      {photos.length === 0 && (
        <p className="gallery-empty">
          Aucune photo dans cet univers pour le moment. Choisissez-en un autre ci-dessus.
        </p>
      )}

      <ul className="gallery" ref={gridRef}>
        {photos.map((item, index) => (
          <li
            // Same key before and after the API answers: photos are not loaded twice
            key={`${item.src} ${item.title}`}
            className="gallery-item"
            style={
              { "--ratio": photoRatio(item.src), "--photo-name": `photo-${item.id}` } as CSSProperties
            }
          >
            <button
              type="button"
              className="photo-button"
              onClick={() => openPhoto(index)}
              aria-label={`Agrandir : ${photoAlt(item)}`}
            >
              <Photo
                {...imageProps(item.src)}
                alt=""
                fill
                sizes="(max-width: 640px) 94vw, (max-width: 1100px) 50vw, 34vw"
                priority={index < 3}
              />
              <span className="photo-title">{item.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label="Photo agrandie"
        onCancel={(event) => {
          event.preventDefault();
          closePhoto();
        }}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && closePhoto()}
      >
        {current && (
          <>
            <div className="viewer-photo">
              <Photo
                key={current.id}
                {...imageProps(current.src)}
                alt={photoAlt(current)}
                fill
                sizes="100vw"
                loading="eager"
              />
            </div>
            <div className="viewer-bar">
              <div className="viewer-caption" aria-live="polite">
                <h2>{current.title}</h2>
                {current.description && <p>{current.description}</p>}
              </div>
              {photos.length > 1 && (
                <div className="viewer-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Photo précédente">
                    <ChevronLeft size={24} />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Photo suivante">
                    <ChevronRight size={24} />
                  </button>
                </div>
              )}
            </div>
            <button type="button" className="viewer-close" onClick={closePhoto} aria-label="Fermer">
              <X size={26} />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
