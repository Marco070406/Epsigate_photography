"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Photo from "./Photo";
import PhotoViewer from "./PhotoViewer";
import { PORTFOLIO_CATEGORIES, type Category, type PortfolioItem } from "@/lib/types";
import { imageProps } from "@/lib/api";
import { photoAlt } from "@/lib/portfolio-data";
import { isListedLast, thumbnailRatio } from "@/lib/photos";

const CATEGORIES: Category[] = ["Tous", ...PORTFOLIO_CATEGORIES];

const PRIORITY_PHOTOS = 3;
/** Photos shown at first, then added by each click on the button */
const BATCH_SIZE = 30;
/** Widest a thumbnail gets on a phone, for a ratio of 1 (see .gallery-item in portfolio.css) */
const PHONE_WIDTH_PER_RATIO = 210 * 1.8;
const NARROW_PHONE = 340;
const SMALL_SIZES = "(max-width: 640px) 50vw, 380px";

/** view-transition-name shared by a thumbnail and its enlarged version */
const ACTIVE_PHOTO = "active-photo";

/** Tells the browser how wide the thumbnail is, so that it loads no larger copy than needed. */
function largeSizes(src: string): string {
  const width = Math.round(thumbnailRatio(src) * PHONE_WIDTH_PER_RATIO);
  const onPhone = width < NARROW_PHONE ? `${width}px` : "94vw";
  return `(max-width: 640px) ${onPhone}, (max-width: 1100px) 50vw, 34vw`;
}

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
  items: PortfolioItem[];
  initialCategory: Category;
}

export default function Gallery({ items, initialCategory }: GalleryProps) {
  const [category, setCategory] = useState(initialCategory);
  const [shownCount, setShownCount] = useState(BATCH_SIZE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const chosen = category === "Tous" ? items : items.filter((item) => item.category === category);
  const large = chosen.filter((item) => !isListedLast(item));
  const small = chosen.filter((item) => isListedLast(item));
  // Small photos come last, in lower rows where they stay sharp
  const photos = [...large, ...small];

  const thumbnailAt = (index: number) =>
    gridRef.current?.querySelectorAll<HTMLElement>(".photo-button")[index];

  const chooseCategory = (next: Category) => {
    const grid = gridRef.current;
    grid?.classList.add("is-sorting");
    withTransition(
      () => {
        setCategory(next);
        setShownCount(BATCH_SIZE);
      },
      () => grid?.classList.remove("is-sorting")
    );
    const query = next === "Tous" ? "" : `?categorie=${encodeURIComponent(next)}`;
    window.history.replaceState(null, "", `/portfolio${query}`);
  };

  const showMore = () => {
    flushSync(() => setShownCount((count) => count + BATCH_SIZE));
    // Keyboard and screen reader users carry on from the first new photo
    thumbnailAt(shownCount)?.focus({ preventScroll: true });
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

  const renderPhoto = (item: PortfolioItem, index: number) => (
    <li
      // Same key before and after the API answers: photos are not loaded twice
      key={`${item.src} ${item.title}`}
      className="gallery-item"
      style={
        { "--ratio": thumbnailRatio(item.src), "--photo-name": `photo-${item.id}` } as CSSProperties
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
          sizes={isListedLast(item) ? SMALL_SIZES : largeSizes(item.src)}
          priority={index < PRIORITY_PHOTOS}
        />
        <span className="photo-title">{item.title}</span>
      </button>
    </li>
  );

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

      <div ref={gridRef}>
        {large.length > 0 && (
          <ul className="gallery">{large.slice(0, shownCount).map(renderPhoto)}</ul>
        )}
        {shownCount > large.length && small.length > 0 && (
          <ul className="gallery is-small">
            {small
              .slice(0, shownCount - large.length)
              .map((item, index) => renderPhoto(item, large.length + index))}
          </ul>
        )}
      </div>

      {shownCount < photos.length && (
        <div className="gallery-more">
          <button type="button" className="btn btn-primary" onClick={showMore}>
            Voir plus de photos
          </button>
          <p>
            {shownCount} photos sur {photos.length}
          </p>
        </div>
      )}

      <PhotoViewer
        photos={photos}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={closePhoto}
      />
    </>
  );
}
