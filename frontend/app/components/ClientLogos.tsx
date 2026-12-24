import Image from "next/image";
import { resolveImageUrl } from "@/lib/api";
import { siteClients } from "@/lib/server/site-content";

/** Keeps the same speed whatever the number of logos. */
const SECONDS_PER_LOGO = 3.9;
/** With fewer logos, a round is still a whole screen wide. */
const MIN_LOGOS_TIMED = 8;

/**
 * Endless strip of client logos. It moves for everyone, even when animations
 * are reduced (the studio's choice), and stops under the mouse.
 */
export default async function ClientLogos() {
  const clients = await siteClients();
  if (clients.length === 0) return null;
  const duration = Math.max(clients.length, MIN_LOGOS_TIMED) * SECONDS_PER_LOGO;

  return (
    <section className="clients" id="references">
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
        <div className="logos-track" style={{ animationDuration: `${duration}s` }}>
          {/* The second copy makes the loop seamless */}
          {[false, true].map((isCopy) => (
            <ul key={String(isCopy)} className="logos-group" aria-hidden={isCopy || undefined}>
              {clients.map(({ id, name, src, width, height }) => (
                <li key={id}>
                  <Image
                    src={resolveImageUrl(src)}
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
    </section>
  );
}
