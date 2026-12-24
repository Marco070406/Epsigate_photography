import type { Metadata } from "next";
import Photo from "./components/Photo";
import Link from "next/link";
import Doors, { type Door } from "./components/Doors";
import ServiceIndex from "./components/ServiceIndex";
import StudioJsonLd from "./components/StudioJsonLd";
import ContactBand from "./components/ContactBand";
import { imageProps } from "@/lib/api";
import { homePhoto } from "@/lib/home-photos";
import { photoAlt } from "@/lib/portfolio-data";
import { sitePortfolio, siteServices } from "@/lib/server/site-content";
import type { Category } from "@/lib/types";
import ClientLogos from "./components/ClientLogos";

export const metadata: Metadata = { alternates: { canonical: "/" } };

interface HomeDoor {
  category: Category;
  label: string;
  src: string;
  /** object-position keeping the face visible in the narrow, closed state */
  focus: string;
}

const DOORS: HomeDoor[] = [
  { category: "Mariage", label: "Mariage", src: "/mariage-oshakati.jpg", focus: "48% 20%" },
  { category: "Portrait", label: "Portrait", src: "/portrait-afro.jpg", focus: "50% 30%" },
  { category: "Séance photo / Model", label: "Séance photo", src: "/robe-wax.jpg", focus: "50% 12%" },
  { category: "Événements", label: "Événements", src: "/concert-scene.jpg", focus: "50% 20%" },
  { category: "Commercial", label: "Commercial", src: "/cocktail.jpg", focus: "50% 50%" },
];
const USUAL_FOCUS = "50% 25%";

/** Offset composition, after the page layouts of the studio's printed portfolio. */
const SELECTION: { slot: string; src: string; width: number; height: number; category: Category }[] = [
  { slot: "a", src: "/tradi-pourpre.jpg", width: 596, height: 717, category: "Tradi photos" },
  { slot: "b", src: "/coiffe-doree.jpg", width: 763, height: 1030, category: "Séance photo / Model" },
  { slot: "c", src: "/mariee-voile.jpg", width: 810, height: 554, category: "Mariage" },
  { slot: "d", src: "/defile-raye.jpg", width: 698, height: 1160, category: "Soirée de la mode" },
  { slot: "e", src: "/jarres.jpg", width: 763, height: 997, category: "Nature morte" },
];

export default async function Home() {
  const [photos, services] = await Promise.all([sitePortfolio(), siteServices()]);

  const doors = DOORS.flatMap(({ category, label, src, focus }): Door[] => {
    const photo = homePhoto(photos, category, src);
    if (!photo) return [];
    return [{ category, label, src: photo.src, alt: photoAlt(photo), focus: photo.src === src ? focus : USUAL_FOCUS }];
  });
  // A photo is not shown twice on the page
  const others = photos.filter((photo) => !doors.some((door) => door.src === photo.src));
  const selection = SELECTION.flatMap((slot) => {
    const photo = homePhoto(others, slot.category, slot.src);
    return photo ? [{ ...slot, photo }] : [];
  });

  return (
    <>
      <section className="hero" id="hero">
        <div className="container hero-text">
          <h1 className="display-1">Vivez l’instant présent.</h1>
          <div className="hero-side">
            <p>
              Découvrez mon univers visuel, où chaque image est une histoire à raconter, et
              laissez-vous emporter par la beauté et l’émotion qui se dégagent de mes photos.
            </p>
            <Link href="/contact" className="btn btn-primary" id="hero-cta-book">
              Réserver une séance
            </Link>
          </div>
        </div>
        <Doors doors={doors} />
      </section>

      <section className="lens" id="photographe">
        <div className="container lens-inner">
          <div className="lens-photo">
            <Photo
              src="/photographe.jpg"
              alt="Mawusse K. Felegnan, un genou à terre, l'œil dans le viseur"
              width={743}
              height={743}
              sizes="(max-width: 900px) 86vw, 42vw"
            />
          </div>
          <div className="lens-text">
            <blockquote>
              Mon appareil photo est mon outil de storytelling. En tant que photographe, je voyage
              à travers les événements, les entreprises et les visages pour capturer les moments
              qui inspirent et qui marquent.
            </blockquote>
            <p className="lens-name">Mawusse K. Felegnan</p>
            <Link href="/a-propos" className="text-link">
              Découvrir le studio
            </Link>
          </div>
        </div>
      </section>

      <section className="selection" id="selection">
        <div className="container">
          <div className="section-head">
            <h2 className="display-2">Portfolio</h2>
            <Link href="/portfolio" className="btn btn-outline">
              Voir tout le portfolio
            </Link>
          </div>
          <div className="selection-grid">
            {selection.map(({ slot, photo, category, width, height }) => (
              <figure key={slot} className={`selection-item slot-${slot}`}>
                <Photo
                  {...imageProps(photo.src)}
                  alt={photoAlt(photo)}
                  width={width}
                  height={height}
                  sizes="(max-width: 760px) 90vw, 42vw"
                  style={{ aspectRatio: `${width} / ${height}`, objectFit: "cover" }}
                />
                <figcaption>{category}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section" id="prestations">
        <div className="container">
          <h2 className="display-2">Services</h2>
          <ServiceIndex services={services} />
        </div>
      </section>

      <ClientLogos />

      <ContactBand />
      <StudioJsonLd />
    </>
  );
}
