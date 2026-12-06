// Загрузка public/data/words.json и построение поискового индекса (раздел 6.2).

import { buildIndex, type SearchIndex } from "@/lib/search";
import type { WordsData } from "@/types";

let cached: Promise<{ data: WordsData; index: SearchIndex }> | undefined;

export function loadWords(): Promise<{ data: WordsData; index: SearchIndex }> {
  if (!cached) {
    cached = fetch(`${import.meta.env.BASE_URL}data/words.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Не удалось загрузить словарь: ${res.status}`);
        return res.json() as Promise<WordsData>;
      })
      .then((data) => ({ data, index: buildIndex(data.entries) }));
  }
  return cached;
}
