"use client";

import { useSearchParams } from "next/navigation";
import type { PortfolioItem } from "@/lib/types";
import Gallery, { toCategory } from "../components/Gallery";

/** Opens the gallery on the category given in the address (?categorie=Mariage). */
export default function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const searchParams = useSearchParams();
  return <Gallery items={items} initialCategory={toCategory(searchParams.get("categorie"))} />;
}
