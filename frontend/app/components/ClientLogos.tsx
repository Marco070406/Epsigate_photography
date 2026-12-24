"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CLIENTS } from "@/lib/site-data";

/**
 * Endless strip of client logos. It starts by itself for everyone, even when
 * animations are reduced (the studio's choice): the button pauses it.
 */
export default function ClientLogos() {
  const viewport = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggle = () => {
    if (!isPlaying) viewport.current?.scrollTo({ left: 0 });
    setIsPlaying(!isPlaying);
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
