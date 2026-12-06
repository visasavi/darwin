// Группирует мелкие под-значения одного слова (Bed.-Nr. вида "1a", "3aα", "3b")
// в более крупные значения с простой числовой нумерацией — запрос пользователя,
// итерация 6 (см. ITERATIONS.md): "если слово одно, а значений много — пиши
// значения числами, без букв... проследи, чтобы у каждого значения были примеры".
//
// Ключ группировки — первая цифра Bed.-Nr. (DWDS сам строит иерархию вокруг неё:
// "3", "3a", "3aα", "3aβ", "3aγ", "3b" — это один концептуальный блок значений
// с общим "родительским" смыслом и разными нюансами). Примеры и коллокации
// объединяются по всей группе — так одно значение почти всегда получает пример,
// даже если конкретному под-значению своего примера в источнике не досталось.

import type { Collocation, Example, WordEntry } from "@/types";

export interface MeaningGroup {
  number: string; // "1", "2", "3"… — без букв
  senses: WordEntry[]; // исходные строки таблицы внутри этого значения, по порядку
  examples: Example[]; // объединены по всем senses, без дублей
  collocations: Collocation[]; // объединены по всем senses, без дублей
}

function leadingNumber(meaningNumber: string | undefined, fallbackIndex: number): string {
  const match = meaningNumber?.match(/^(\d+)/);
  return match ? match[1] : String(fallbackIndex + 1);
}

function dedupeExamples(examples: Example[]): Example[] {
  const seen = new Set<string>();
  const result: Example[] = [];
  for (const ex of examples) {
    if (seen.has(ex.text)) continue;
    seen.add(ex.text);
    result.push(ex);
  }
  return result;
}

function dedupeCollocations(collocations: Collocation[]): Collocation[] {
  const seen = new Set<string>();
  const result: Collocation[] = [];
  for (const c of collocations) {
    const key = `${c.partner}|${c.text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(c);
  }
  return result;
}

export function groupMeanings(entries: WordEntry[]): MeaningGroup[] {
  const order: string[] = [];
  const bySense = new Map<string, WordEntry[]>();

  entries.forEach((entry, i) => {
    const key = leadingNumber(entry.meaningNumber, i);
    const list = bySense.get(key);
    if (list) list.push(entry);
    else {
      bySense.set(key, [entry]);
      order.push(key);
    }
  });

  return order.map((number) => {
    const senses = bySense.get(number)!;
    const examples = dedupeExamples(senses.flatMap((s) => s.examplesDe));
    const collocations = dedupeCollocations(senses.flatMap((s) => s.collocations));

    // Если у объединённого значения в итоге нет ни одного предложения-примера,
    // но есть короткие словарные фразы (коллокации) — лучше показать их как
    // пример, чем оставить блок «Примеры» пустым (см. запрос пользователя).
    const finalExamples =
      examples.length > 0
        ? examples
        : dedupeExamples(
            collocations.map((c) => ({ text: c.text, translation: c.translation, lang: c.lang })),
          );

    return { number, senses, examples: finalExamples, collocations };
  });
}
