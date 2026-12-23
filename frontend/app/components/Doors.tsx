"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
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
  { category: "Mariage", label: "Mariages", src: "/mariage-oshakati.jpg", alt: "Mariés enlacés sous les arbres", focus: "48% 20%" },
  { category: "Portrait", label: "Portraits", src: "/coiffe-doree.jpg", alt: "Femme en tenue rouge et coiffe dorée", focus: "56% 15%" },
  { category: "Mode", label: "Mode", src: "/fashion.jpg", alt: "Portrait mode en veste moutarde sur fond noir", focus: "50% 20%" },
  { category: "Événementiel", label: "Événements", src: "/concert-scene.jpg", alt: "Chanteur sur scène en chemise rayée", focus: "50% 20%" },
  { category: "Commercial", label: "Publicité", src: "/cocktail.jpg", alt: "Cocktail glacé sur le comptoir d'un bar", focus: "50% 50%" },
];

const INITIAL_DOOR = 2;

/**
 * The studio's worlds as five doors standing ajar: pointing at one, focusing it
 * or tapping it opens it; an open door leads to its photos.
 */
export default function Doors() {
  const [open, setOpen] = useState(INITIAL_DOOR);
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
    <nav className="doors" aria-label="Portfolio par univers">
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
            <Image
              src={door.src}
              alt={door.alt}
              fill
              sizes="(max-width: 760px) 70vw, 46vw"
              decoding="sync"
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
