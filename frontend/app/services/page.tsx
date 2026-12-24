import type { Metadata } from "next";
import ContactBand from "../components/ContactBand";
import ServiceList from "./ServiceList";

export const metadata: Metadata = {
  title: "Services et tarifs",
  description:
    "Mariage, événements, séance photo, photo professionnelle, soirée de la mode et publicité : les services et tarifs d'Epsigate Photography à Lomé.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Services et tarifs</h1>
      </section>
      <ServiceList />
      <ContactBand />
    </>
  );
}
