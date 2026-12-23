import type { Metadata } from "next";
import Photo from "../components/Photo";
import ContactBand from "../components/ContactBand";
import Team from "./Team";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Mawusse K. Felegnan et les photographes d'Epsigate : un studio de Lomé qui suit ses sujets partout.",
};

const FIELD_PHOTOS = [
  { src: "/equipe-1.jpg", alt: "Photographe au téléobjectif pendant une conférence" },
  { src: "/equipe-2.jpg", alt: "Photographe accrédité à la COP29 de Bakou, en Azerbaïdjan" },
  { src: "/equipe-3.jpg", alt: "Photographe en reportage devant une voiture officielle" },
  { src: "/equipe-4.jpg", alt: "Mawusse K. Felegnan, un genou à terre, en pleine prise de vue" },
  { src: "/equipe-5.jpg", alt: "Photographe casqué sur un chantier" },
];

const COMMITMENTS = [
  {
    title: "Vous écouter d’abord",
    text: "Nous partons de votre univers et de vos attentes, pour des images qui vous ressemblent.",
  },
  {
    title: "Soigner chaque image",
    text: "Composition, lumière, couleur : rien n’est laissé au hasard, de la prise de vue à la retouche.",
  },
  {
    title: "Rester discrets",
    text: "Familles, entreprises ou institutions, ce que nous voyons chez vous reste chez vous.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Nos chasseurs d’images</h1>
        <p>
          D’une cérémonie à Lomé à la COP29 de Bakou, les photographes d’Epsigate vont là où
          l’histoire se passe.
        </p>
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

      <section className="container story">
        <h2 className="display-2">L’appareil photo comme outil de storytelling</h2>
        <div className="story-text">
          <p>
            Epsigate Photography est le studio de Mawusse K. Felegnan, installé à Djidjolé, à
            Lomé. Il voyage à travers les événements, les entreprises et les visages pour capturer
            les moments qui inspirent et qui marquent.
          </p>
          <p>
            Mariages, portraits, défilés, concerts, sommets institutionnels, campagnes
            publicitaires : le studio travaille au Togo, en Afrique de l’Ouest et plus loin quand
            le projet le demande. Pour vos projets vidéo, nous sommes aussi disponibles.
          </p>
        </div>
      </section>

      <section className="commitments">
        <div className="container commitments-inner">
          {COMMITMENTS.map((commitment) => (
            <div key={commitment.title}>
              <h2>{commitment.title}</h2>
              <p>{commitment.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Team />

      <ContactBand
        title="Venez nous voir au studio"
        text="Nous recevons sur rendez-vous à Djidjolé, à côté de l’école des sourds."
      />
    </>
  );
}
