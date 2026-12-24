import type { Metadata } from "next";
import ContactBand from "../components/ContactBand";
import ServiceList from "./ServiceList";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Photographe mariage et événements à Lomé",
  description:
    "Mariage, événements, séance photo, photo professionnelle, soirée de la mode et publicité : les services d'Epsigate Photography à Lomé.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Services</h1>
      </section>
      <ServiceList />
      <ContactBand />
    </>
  );
}
