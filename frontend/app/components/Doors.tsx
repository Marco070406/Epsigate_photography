"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import Photo from "./Photo";
import Link from "next/link";
import type { Category } from "@/lib/types";

interface Door {
  category: Category;
  label: string;
  src: string;
  alt: string;
  /** object-position keeping the face visible in the narrow, closed state */
  focus: string;
}

const DOORS: Door[] = [
  { category: "Mariage", label: "Mariage", src: "/mariage-oshakati.jpg", alt: "Mariés enlacés sous les arbres", focus: "48% 20%" },
  { category: "Portrait", label: "Portrait", src: "/portrait-afro.jpg", alt: "Femme aux cheveux afro, la main tendue", focus: "50% 30%" },
  { category: "Séance photo / Model", label: "Séance photo", src: "/robe-wax.jpg", alt: "Modèle en longue robe wax bleu et orange", focus: "50% 12%" },
  { category: "Événements", label: "Événements", src: "/concert-scene.jpg", alt: "Chanteur sur scène en chemise rayée", focus: "50% 20%" },
  { category: "Commercial", label: "Commercial", src: "/cocktail.jpg", alt: "Cocktail glacé sur le comptoir d'un bar", focus: "50% 50%" },
];

const INITIAL_DOOR = 2;
const NEXT_DOOR_MS = 3500;

/**
 * The studio's worlds as five doors standing ajar. They open one after the
 * other by themselves; pointing at one, focusing it or tapping it opens it, and
 * the round waits while the mouse or the keyboard is on them. An open door
 * leads to its photos.
 */
export default function Doors() {
  const [open, setOpen] = useState(INITIAL_DOOR);
  const [held, setHeld] = useState(false);
  const doorsRef = useRef<HTMLElement>(null);

  // Restarts at each opening, so a door opened by hand stays its full time
  useEffect(() => {
    if (held) return;
    const timer = setInterval(() => {
      const isOnScreen = (doorsRef.current?.getBoundingClientRect().bottom ?? 0) > 0;
      if (isOnScreen && !document.hidden) setOpen((open + 1) % DOORS.length);
    }, NEXT_DOOR_MS);
    return () => clearInterval(timer);
  }, [open, held]);

  // On touch screens the first tap only opens the door
  const tapOpensDoor = useRef(false);

  const handlePointerDown = (event: PointerEvent, index: number) => {
    tapOpensDoor.current = event.pointerType !== "mouse" && index !== open;
  };

  const handleClick = (event: MouseEvent, index: number) => {
    if (!tapOpensDoor.current) return;
    tapOpensDoor.current = false;
    event.preventDefault();
    setOpen(index);
  };

  return (
    <nav
      ref={doorsRef}
      className="doors"
      aria-label="Portfolio par univers"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {DOORS.map((door, index) => (
        <Link
          key={door.category}
          href={`/portfolio?categorie=${encodeURIComponent(door.category)}`}
          className={`door${index === open ? " is-open" : ""}`}
          style={{ "--order": Math.abs(index - INITIAL_DOOR) } as CSSProperties}
          onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
          onPointerDown={(event) => handlePointerDown(event, index)}
          onClick={(event) => handleClick(event, index)}
          onFocus={() => setOpen(index)}
          draggable={false}
        >
          <span className="door-photo">
            <Photo
              src={door.src}
              alt={door.alt}
              fill
              sizes="(max-width: 760px) 70vw, 46vw"
              priority={index === INITIAL_DOOR}
              loading={index === INITIAL_DOOR ? undefined : "eager"}
              style={{ objectPosition: door.focus }}
            />
          </span>
          <span className="door-label">{door.label}</span>
        </Link>
      ))}
    </nav>
  );
}
