import { DEFAULT_PORTFOLIO } from "@/lib/portfolio-data";
import type { Category, PortfolioItem } from "@/lib/types";

/**
 * Photo standing for a category on the home page: the one chosen for the layout,
 * unless the admin put another one first in the category or took it off the site.
 */
export function homePhoto(
  photos: readonly PortfolioItem[],
  category: Category,
  chosenSrc: string
): PortfolioItem | undefined {
  const inCategory = photos.filter((photo) => photo.category === category);
  const usualFirst = DEFAULT_PORTFOLIO.find(
    ({ src, category: usual }) => usual === category && inCategory.some((photo) => photo.src === src)
  );
  const first = inCategory[0];
  if (first?.src !== usualFirst?.src) return first;
  return inCategory.find((photo) => photo.src === chosenSrc) ?? first;
}
