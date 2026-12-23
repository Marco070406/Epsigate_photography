import type { Metadata } from "next";
import ContactBand from "../components/ContactBand";
import ServiceList from "./ServiceList";

export const metadata: Metadata = {
  title: "Services et tarifs",
  description:
    "Mariage, portrait, mode, événementiel, produit et retouche : les prestations et tarifs du studio photo Epsigate à Lomé.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Services et tarifs</h1>
        <p>En studio à Lomé ou chez vous, voici ce que comprend chaque prestation.</p>
      </section>
      <ServiceList />
      <ContactBand
        title="Votre projet sort du cadre ?"
        text="Nous préparons aussi des devis sur mesure, photo et vidéo, au Togo comme à l’étranger."
      />
    </>
  );
}
