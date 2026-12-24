import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDetails, StudioMap } from "./ContactDetails";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact et réservation",
  description:
    "Demandez un devis ou réservez une séance photo avec Epsigate Photography, à Lomé et partout au Togo.",
};

export default function ContactPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Contact</h1>
        <p>Pour vos projets vidéos, nous sommes aussi disponibles.</p>
      </section>
      <section className="container contact-layout">
        <div className="contact-form">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
        <ContactDetails />
      </section>
      <StudioMap />
    </>
  );
}
