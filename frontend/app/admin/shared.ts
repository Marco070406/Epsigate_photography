import type { Dispatch, SetStateAction } from "react";

export interface TabProps<T> {
  items: T[];
  setItems: Dispatch<SetStateAction<T[]>>;
}

/** Lower case, without accents: "Événements" is found with "evenement". */
const simplify = (text: string): string =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Whether every word of `search` is in one of the texts. */
export function matches(search: string, ...texts: (string | undefined)[]): boolean {
  const content = simplify(texts.join(" "));
  return simplify(search).split(/\s+/).every((word) => content.includes(word));
}

/** Copy of the list with one item moved by `step` places. */
export function moveItem<T>(items: readonly T[], index: number, step: -1 | 1): T[] {
  const target = index + step;
  if (target < 0 || target >= items.length) return [...items];
  return items.map((item, place) => {
    if (place === index) return items[target];
    return place === target ? items[index] : item;
  });
}
