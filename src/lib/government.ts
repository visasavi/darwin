// Разбор колонки Rektion (управление глагола, итерация 20) для показа в
// карточке. Формулировки таблицы ("+Akk (etw.)", "sich auf etw. (Akk)
// beziehen") не пересказываем — 900+ разных вариантов, любая эвристика что-то
// исказила бы. Только убираем служебный "+" в начале частей и размечаем
// падежи и предлоги, чтобы их можно было выделить.

import type { WordEntry } from "@/types";

export type CaseName = "Akk" | "Dat" | "Gen" | "Nom";
export type GovernmentPart = { text: string; kind: "case" | "prep" | "text" };

const CASES = new Set<string>(["Akk", "Dat", "Gen", "Nom"]);
const PREPOSITIONS = new Set(
  "als an auf aus bei durch für gegen gegenüber in mit nach ohne über um unter von vor wegen zu zwischen sich".split(" "),
);

export function governmentText(entry: WordEntry): string | undefined {
  // У причастий-прилагательных строка унаследовала управление глагола — не показываем.
  if (entry.pos !== "verb" && entry.pos !== "other") return undefined;
  const raw = entry.de.verb?.government;
  if (!raw) return undefined;
  const text = raw.replace(/(^|;\s*)\+\s*/g, "$1");
  if (!entry.de.verb?.reflexive || /\bsich\b/.test(text)) return text;
  const reflexiveCase = entry.de.verb.reflexiveNote?.includes("Dat") ? "Dat" : "Akk";
  return `${text}; auch: sich (${reflexiveCase})`;
}

export function parseGovernment(text: string): GovernmentPart[] {
  return text
    .split(/(\p{L}+)/u)
    .filter(Boolean)
    .map((token) => ({
      text: token,
      kind: CASES.has(token) ? "case" : PREPOSITIONS.has(token) ? "prep" : "text",
    }));
}
