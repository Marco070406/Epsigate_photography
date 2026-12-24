import type { Metadata } from "next";
import Photo from "../components/Photo";
import ContactBand from "../components/ContactBand";
import { imageProps } from "@/lib/api";
import { siteTexts } from "@/lib/server/site-content";

export const metadata: Metadata = {
  alternates: { canonical: "/a-propos" },
  title: "Mawusse K. Felegnan, photographe à Lomé",
  description:
    "Mawusse K. Felegnan, Epsigate Photography, Lomé : mon appareil photo est mon outil de storytelling.",
};

export default async function AboutPage() {
  const texts = await siteTexts();
  const paragraphs = texts.aboutText.split("\n").filter((line) => line.trim());

  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">{texts.aboutTitle}</h1>
      </section>

      {texts.fieldPhotos.length > 0 && (
        <div className="field-photos">
          {texts.fieldPhotos.map((photo, index) => (
            <div key={`${index} ${photo.src}`} className="field-photo">
              <Photo
                {...imageProps(photo.src)}
                alt={photo.alt}
                fill
                sizes="(max-width: 760px) 60vw, 34vw"
                priority={index < 3}
              />
            </div>
          ))}
        </div>
      )}

      <section className="story-band">
        <div className="container story">
          <h2 className="display-2">{texts.aboutHeading}</h2>
          <div className="story-text">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{texts.photographerName}</p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
