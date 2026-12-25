"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "./Photo";
import { imageProps } from "@/lib/api";
import { maxViewerWidth } from "@/lib/photos";
import { photoAlt } from "@/lib/portfolio-data";
import type { PortfolioItem } from "@/lib/types";

/** Photos loaded on each side of the current one, ready for the next swipe */
const LOADED_AROUND = 1;

interface PhotoViewerProps {
  photos: PortfolioItem[];
  /** null when the viewer is closed */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Enlarged photos, side by side in a strip that the browser scrolls itself:
 * swiping follows the finger; the arrow keys and buttons scroll the same strip.
 */
export default function PhotoViewer({ photos, index, onIndexChange, onClose }: PhotoViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  /** Photo an arrow is scrolling to, so that quick presses add up */
  const targetRef = useRef<number | null>(null);
  const current = index === null ? undefined : photos[index];
  const isOpen = Boolean(current);

  const scrollToPhoto = (next: number, behavior: ScrollBehavior) => {
    const strip = stripRef.current;
    strip?.scrollTo({ left: next * strip.clientWidth, behavior });
  };

  const showOpenedPhoto = useEffectEvent(() => {
    targetRef.current = null;
    scrollToPhoto(index ?? 0, "instant");
  });

  // <dialog> handles the focus trap, Escape and returning focus
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen) {
      if (dialog?.open) dialog.close();
      return;
    }
    if (!dialog?.open) dialog?.showModal();
    showOpenedPhoto();
  }, [isOpen]);

  const step = (offset: number) => {
    if (index === null || photos.length < 2) return;
    const from = targetRef.current ?? index;
    const next = (from + offset + photos.length) % photos.length;
    const isNeighbour = Math.abs(next - from) === 1;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetRef.current = next;
    scrollToPhoto(next, isNeighbour && !reduceMotion ? "smooth" : "instant");
  };

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  });

  // On the document: the arrows keep working after a click on the photo
  useEffect(() => {
    if (!isOpen) return;
    const listener = (event: KeyboardEvent) => handleKeyDown(event);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, [isOpen]);

  const handleScroll = () => {
    const strip = stripRef.current;
    if (!strip?.clientWidth || index === null) return;
    const visible = Math.round(strip.scrollLeft / strip.clientWidth);
    if (visible === targetRef.current) targetRef.current = null;
    if (visible !== index && photos[visible]) onIndexChange(visible);
  };

  const releaseTarget = () => {
    targetRef.current = null;
  };

  const closeFromBackground = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    if (!target.closest(".viewer-photo, .viewer-bar, .viewer-close")) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-label="Photo agrandie"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={closeFromBackground}
    >
      {current && index !== null && (
        <>
          <ul
            ref={stripRef}
            className="viewer-strip"
            tabIndex={-1}
            onScroll={handleScroll}
            onTouchStart={releaseTarget}
            onWheel={releaseTarget}
          >
            {photos.map((photo, position) => (
              <li
                key={photo.id}
                className={position === index ? "viewer-slide is-current" : "viewer-slide"}
                aria-hidden={position !== index}
              >
                {Math.abs(position - index) <= LOADED_AROUND && (
                  <div className="viewer-photo" style={{ maxWidth: maxViewerWidth(photo.src) }}>
                    <Photo
                      {...imageProps(photo.src)}
                      alt={photoAlt(photo)}
                      fill
                      sizes="100vw"
                      loading="eager"
                      draggable={false}
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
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
          <button type="button" className="viewer-close" onClick={onClose} aria-label="Fermer">
            <X size={26} />
          </button>
        </>
      )}
    </dialog>
  );
}
