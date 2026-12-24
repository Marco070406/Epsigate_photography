import type { Metadata } from "next";
import { Suspense } from "react";
import ContactBand from "../components/ContactBand";
import Gallery from "../components/Gallery";
import { sitePortfolio } from "@/lib/server/site-content";
import PortfolioGallery from "./PortfolioGallery";

export const metadata: Metadata = {
  alternates: { canonical: "/portfolio" },
  title: "Portfolio",
  description:
    "Découvrez mon univers visuel, où chaque image est une histoire à raconter. Epsigate Photography, Lomé.",
};

export default async function PortfolioPage() {
  const items = await sitePortfolio();

  return (
    <>
      <section className="container page-intro">
        <h1 className="display-1">Portfolio</h1>
        <p>Chaque image est une histoire à raconter.</p>
      </section>
      <section className="gallery-section" aria-label="Photos">
        <Suspense fallback={<Gallery items={items} initialCategory="Tous" />}>
          <PortfolioGallery items={items} />
        </Suspense>
      </section>
      <ContactBand />
    </>
  );
}
