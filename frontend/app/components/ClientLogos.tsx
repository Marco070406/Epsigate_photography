import Image from "next/image";
import { CLIENTS } from "@/lib/site-data";

/**
 * Endless strip of client logos. It moves for everyone, even when animations
 * are reduced (the studio's choice), and stops under the mouse.
 */
export default function ClientLogos() {
  return (
    <>
      <div className="container clients-head">
        <h2 className="display-2">
          Des marques qui font la différence, des collaborations qui inspirent
        </h2>
        <p>
          Nous sommes reconnaissants envers les entreprises qui ont choisi de travailler avec
          nous pour capturer leur essence.
        </p>
      </div>
      <div className="logos">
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
