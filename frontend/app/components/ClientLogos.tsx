"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { CLIENTS } from "@/lib/site-data";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Endless strip of client logos. It starts by itself, except for visitors who
 * turned animations off: they scroll it by hand or start it with the button.
 */
export default function ClientLogos() {
  const viewport = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const isPlaying = choice ?? !reducedMotion;

  const toggle = () => {
    if (!isPlaying) viewport.current?.scrollTo({ left: 0 });
    setChoice(!isPlaying);
  };

  return (
    <>
      <div className="container clients-head">
        <h2>Ils nous ont confié leur image</h2>
        <button type="button" className="text-link clients-toggle" onClick={toggle}>
          {isPlaying ? "Mettre en pause" : "Faire défiler"}
        </button>
      </div>
      <div
        ref={viewport}
        className={`logos ${isPlaying ? "is-playing" : ""}`}
        role="region"
        aria-label="Logos de nos clients"
        tabIndex={isPlaying ? undefined : 0}
      >
        <div className="logos-track">
          {/* The second copy makes the loop seamless */}
          {[false, true].map((isCopy) => (
            <ul key={String(isCopy)} className="logos-group" aria-hidden={isCopy || undefined}>
              {CLIENTS.map(({ name, logo, width, height }) => (
                <li key={logo}>
                  <Image
                    src={`/logos/${logo}.webp`}
                    alt={isCopy ? "" : name}
                    title={name}
                    width={width}
                    height={height}
                    loading="eager"
                    fetchPriority="low"
                    unoptimized
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
