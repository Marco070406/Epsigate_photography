import { useLayoutEffect, useRef, useState, type RefObject } from "react";

const GAP = 6;
const EDGE = 12;

interface PopoverState {
  open: boolean;
  setOpen: (open: boolean) => void;
  rootRef: RefObject<HTMLDivElement | null>;
  panelRef: RefObject<HTMLDivElement | null>;
}

/** Puts the panel under its field, or above it when there is more room there. */
function placePanel(field: DOMRect, panel: HTMLElement): void {
  const below = window.innerHeight - field.bottom - GAP - EDGE;
  const above = field.top - GAP - EDGE;
  panel.style.minWidth = `${field.width}px`;
  panel.style.maxHeight = "";
  const goesBelow = panel.offsetHeight <= below || below >= above;
  panel.style.maxHeight = `${Math.min(panel.offsetHeight, goesBelow ? below : above)}px`;

  const maxLeft = document.documentElement.clientWidth - panel.offsetWidth - EDGE;
  panel.style.left = `${Math.max(EDGE, Math.min(field.left, maxLeft))}px`;
  panel.style.top = goesBelow
    ? `${field.bottom + GAP}px`
    : `${field.top - GAP - panel.offsetHeight}px`;
}

/**
 * Panel opened by a form field. It is shown in the browser's top layer, so the
 * scrolling tables and windows of the admin never cut it.
 */
export function usePopover(): PopoverState {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    if (!open || !root || !panel) return;

    const place = () => {
      const field = root.getBoundingClientRect();
      if (field.bottom < 0 || field.top > window.innerHeight) setOpen(false);
      else placePanel(field, panel);
    };
    const onScroll = (e: Event) => {
      if (!panel.contains(e.target as Node)) place();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!root.contains(e.target as Node)) setOpen(false);
    };

    panel.showPopover?.();
    place();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return { open, setOpen, rootRef, panelRef };
}
