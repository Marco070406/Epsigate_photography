"use client";

import { useSearchParams } from "next/navigation";
import Gallery, { toCategory } from "../components/Gallery";

/** Opens the gallery on the category given in the address (?categorie=Mariage). */
export default function PortfolioGallery() {
  const searchParams = useSearchParams();
  return <Gallery initialCategory={toCategory(searchParams.get("categorie"))} />;
}
