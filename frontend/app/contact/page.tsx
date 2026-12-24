import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDetails, StudioMap } from "./ContactDetails";
import ContactForm from "./ContactForm";
import { siteServices, siteTexts } from "@/lib/server/site-content";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Réserver une séance photo à Lomé",
  description:
    "Demandez un devis ou réservez une séance photo avec Epsigate Photography, à Lomé et partout au Togo.",
};

export default async function ContactPage() {
  const [allServices, texts] = await Promise.all([siteServices(), siteTexts()]);
  const services = allServices.map(({ id, title }) => ({ id, title }));

  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Contact</h1>
        {texts.bandText && <p>{texts.bandText}</p>}
      </section>
      <section className="container contact-layout">
        <div className="contact-form">
          <Suspense fallback={null}>
            <ContactForm services={services} />
          </Suspense>
        </div>
        <ContactDetails />
      </section>
      <StudioMap />
    </>
  );
}
