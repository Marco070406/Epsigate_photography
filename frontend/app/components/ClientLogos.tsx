import Image from "next/image";
import { CLIENTS } from "@/lib/site-data";

/**
 * Endless strip of client logos. It moves for everyone, even when animations
 * are reduced (the studio's choice), and stops under the mouse.
 */
export default function ClientLogos() {
  return (
    <>
      <h2 className="container">Ils nous ont confié leur image</h2>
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
