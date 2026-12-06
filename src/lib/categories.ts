// Категории (колонка "Tags" исходной таблицы, уже разбита на атомарные тэги
// в scripts/build-data.ts) для браузинга по темам в сайдбаре — раздел
// «Категории слева», ITERATIONS.md, итерация 4.

import type { UiLang } from "@/lib/i18n";
import type { WordEntry } from "@/types";

export interface Category {
  tag: string;
  count: number; // число уникальных лемм с этим тэгом
  lemmas: string[]; // отсортированы, без дублей (омонимы/разные значения — одна лемма)
}

// Тэг (колонка Tags) хранится в данных всегда на русском — это канонический
// ключ для фильтрации. Но интерфейс теперь трёхъязычный (итерация 10, пункт 2
// в запросе пользователя: "категории написаны только на русском"), поэтому
// для отображения переводим по этому фиксированному словарю из 14 тэгов.
const CATEGORY_LABELS: Record<string, Record<UiLang, string>> = {
  "труд": { ru: "труд", de: "Arbeit", am: "Աշխատանք" },
  "право": { ru: "право", de: "Recht", am: "Իրավունք" },
  "общество": { ru: "общество", de: "Gesellschaft", am: "Հասարակություն" },
  "экономика": { ru: "экономика", de: "Wirtschaft", am: "Տնտեսություն" },
  "управление": { ru: "управление", de: "Verwaltung", am: "Կառավարում" },
  "политика": { ru: "политика", de: "Politik", am: "Քաղաքականություն" },
  "образование": { ru: "образование", de: "Bildung", am: "Կրթություն" },
  "соцобеспечение": {
    ru: "соцобеспечение",
    de: "Sozialversicherung",
    am: "Սոցիալական ապահովություն",
  },
  "оплата": { ru: "оплата", de: "Entlohnung", am: "Վարձատրություն" },
  "охрана труда": { ru: "охрана труда", de: "Arbeitsschutz", am: "Աշխատանքի պաշտպանություն" },
  "профсоюзы": { ru: "профсоюзы", de: "Gewerkschaften", am: "Արհմիություններ" },
  "цифровизация": { ru: "цифровизация", de: "Digitalisierung", am: "Թվայնացում" },
  "гендер": { ru: "гендер", de: "Gender", am: "Գենդեր" },
  "миграция": { ru: "миграция", de: "Migration", am: "Միգրացիա" },
};

export function categoryLabel(tag: string, lang: UiLang): string {
  return CATEGORY_LABELS[tag]?.[lang] ?? tag;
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
