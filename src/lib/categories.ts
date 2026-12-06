// Категории (колонка "Tags" исходной таблицы, уже разбита на атомарные тэги
// в scripts/build-data.ts) для браузинга по темам в сайдбаре — раздел
// «Категории слева», ITERATIONS.md, итерация 4.

import type { WordEntry } from "@/types";

export interface Category {
  tag: string;
  count: number; // число уникальных лемм с этим тэгом
  lemmas: string[]; // отсортированы, без дублей (омонимы/разные значения — одна лемма)
}

export function collectCategories(entries: WordEntry[]): Category[] {
  const map = new Map<string, Set<string>>();
  for (const entry of entries) {
    for (const tag of entry.tags ?? []) {
      const set = map.get(tag);
      if (set) set.add(entry.lemma);
      else map.set(tag, new Set([entry.lemma]));
    }
  }
  return Array.from(map.entries())
    .map(([tag, lemmas]) => ({ tag, count: lemmas.size, lemmas: Array.from(lemmas).sort() }))
    .sort((a, b) => b.count - a.count);
}
