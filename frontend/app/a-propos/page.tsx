import type { Metadata } from "next";
import Photo from "../components/Photo";
import ContactBand from "../components/ContactBand";
import Team from "./Team";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Mawusse K. Felegnan, Epsigate Photography, Lomé : mon appareil photo est mon outil de storytelling.",
};

const FIELD_PHOTOS = [
  { src: "/equipe-1.jpg", alt: "Photographe au téléobjectif pendant une conférence" },
  { src: "/equipe-2.jpg", alt: "Photographe accrédité à la COP29 de Bakou, en Azerbaïdjan" },
  { src: "/equipe-3.jpg", alt: "Photographe en reportage devant une voiture officielle" },
  { src: "/equipe-4.jpg", alt: "Mawusse K. Felegnan, un genou à terre, en pleine prise de vue" },
  { src: "/equipe-5.jpg", alt: "Photographe casqué sur un chantier" },
  { src: "/equipe-6.jpg", alt: "Photographe en costume filmant un panneau NewDeal" },
];

export default function AboutPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Nos chasseurs d’images</h1>
      </section>

      <div className="field-photos">
        {FIELD_PHOTOS.map((photo, index) => (
          <div key={photo.src} className="field-photo">
            <Photo
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 760px) 60vw, 24vw"
              priority={index < 3}
            />
          </div>
        ))}
      </div>

      <section className="story-band">
        <div className="container story">
          <h2 className="display-2">Mon appareil photo est mon outil de storytelling.</h2>
          <div className="story-text">
            <p>
              En tant que photographe, je voyage à travers les événements, les entreprises et les
              visages pour capturer les moments qui inspirent et qui marquent.
            </p>
            <p>
              Découvrez mon univers visuel, où chaque image est une histoire à raconter, et
              laissez-vous emporter par la beauté et l’émotion qui se dégagent de mes photos.
            </p>
            <p>Mawusse K. Felegnan</p>
          </div>
        </div>
      </section>

      <Team />

      <ContactBand />
    </>
  );
}
