import type { Metadata } from "next";
import { Suspense } from "react";
import ContactBand from "../components/ContactBand";
import Gallery from "../components/Gallery";
import PortfolioGallery from "./PortfolioGallery";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Découvrez mon univers visuel, où chaque image est une histoire à raconter. Epsigate Photography, Lomé.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Portfolio</h1>
        <p>Chaque image est une histoire à raconter.</p>
      </section>
      <section className="gallery-section" aria-label="Photos">
        <Suspense fallback={<Gallery initialCategory="Tous" />}>
          <PortfolioGallery />
        </Suspense>
      </section>
      <ContactBand />
    </>
  );
}
