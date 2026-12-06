// Группирует строки-значения одного слова в одну карточку (запрос пользователя,
// итерация 5, ITERATIONS.md): "1 слово имеет хоть 10 значений — пиши это под
// 1 словом". Homonym (I/II, напр. Bank «скамья» vs Bank «банк») — это разные
// слова, которые просто одинаково пишутся, их НЕ объединяем в одну карточку.

import type { WordEntry } from "@/types";

export interface LemmaGroup {
  key: string; // lemma + homonym, для React key
  lemma: string;
  homonym?: string;
  meanings: WordEntry[]; // в исходном порядке таблицы (обычно уже по возрастанию Bed.-Nr.)
}

export function groupByLemma(entries: WordEntry[]): LemmaGroup[] {
  const groups: LemmaGroup[] = [];
  const indexByKey = new Map<string, number>();

  for (const entry of entries) {
    const key = `${entry.lemma}__${entry.homonym ?? ""}`;
    const existingIndex = indexByKey.get(key);
    if (existingIndex !== undefined) {
      groups[existingIndex].meanings.push(entry);
    } else {
      indexByKey.set(key, groups.length);
      groups.push({ key, lemma: entry.lemma, homonym: entry.homonym, meanings: [entry] });
    }
  }

  return groups;
}
