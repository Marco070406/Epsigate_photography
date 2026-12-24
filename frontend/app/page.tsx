import Photo from "./components/Photo";
import Link from "next/link";
import Doors from "./components/Doors";
import ServiceIndex from "./components/ServiceIndex";
import ContactBand from "./components/ContactBand";
import { photoAlt } from "@/lib/portfolio-data";
import ClientLogos from "./components/ClientLogos";

/** Offset composition, after the page layouts of the studio's printed portfolio. */
const SELECTION = [
  { slot: "a", src: "/tradi-pourpre.jpg", width: 596, height: 717, title: "Tradi photos" },
  { slot: "b", src: "/coiffe-doree.jpg", width: 763, height: 1030, title: "Séance photo / Model" },
  { slot: "c", src: "/mariee-voile.jpg", width: 810, height: 554, title: "Mariage" },
  { slot: "d", src: "/defile-raye.jpg", width: 698, height: 1160, title: "Soirée de la mode" },
  { slot: "e", src: "/jarres.jpg", width: 763, height: 997, title: "Nature morte" },
];

export default function Home() {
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
        <Doors />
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
            {SELECTION.map((photo) => (
              <figure key={photo.slot} className={`selection-item slot-${photo.slot}`}>
                <Photo
                  src={photo.src}
                  alt={photoAlt(photo)}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 760px) 90vw, 42vw"
                />
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section" id="prestations">
        <div className="container">
          <h2 className="display-2">Prestations et tarifs</h2>
          <ServiceIndex />
        </div>
      </section>

      <section className="clients" id="references">
        <ClientLogos />
      </section>

      <ContactBand />
    </>
  );
}
