// Строит цветовую разметку частей слова (раздел 3.2 PROJECT.md).
// Используется и скриптом scripts/build-data.ts (Node), и — если понадобится
// пересчитать разметку на клиенте — компонентами. Чистые функции, без DOM.

import type { WordPart } from "@/types";

export interface SeparablePrefixInfo {
  prefix: string;
  separable: boolean;
}

/** Парсит колонку "Trennbares Präfix", напр. "ab (отделяемая)" / "be (неотделяемая)". */
export function parseSeparablePrefix(
  raw: string | undefined | null,
): SeparablePrefixInfo | undefined {
  if (!raw) return undefined;
  const match = raw.match(/^([a-zäöüß]+)[\s-]*\((отделяемая|неотделяемая)\)/iu);
  if (!match) return undefined;
  return {
    prefix: match[1],
    separable: match[2] === "отделяемая",
  };
}

/** Разметка самого слова (артикль + приставка + корень). */
export function buildDeParts(
  lemma: string,
  article: "der" | "die" | "das" | undefined,
  prefixInfo: SeparablePrefixInfo | undefined,
): WordPart[] {
  const parts: WordPart[] = [];
  if (article) {
    parts.push({ text: article, kind: "article", gender: article });
  }

  let rest = lemma;
  if (prefixInfo && lemma.toLowerCase().startsWith(prefixInfo.prefix.toLowerCase())) {
    const prefixText = lemma.slice(0, prefixInfo.prefix.length);
    parts.push({
      text: prefixText,
      kind: prefixInfo.separable ? "prefix-sep" : "prefix-insep",
    });
    rest = lemma.slice(prefixInfo.prefix.length);
  }

  if (rest) parts.push({ text: rest, kind: "root" });
  return parts;
}

const UMLAUT_EQUIVALENTS: Record<string, string> = {
  ä: "a",
  ö: "o",
  ü: "u",
};

function foldUmlaut(ch: string): string {
  return UMLAUT_EQUIVALENTS[ch] ?? ch;
}

/**
 * Разметка формы множественного числа, напр. "die Häuser" → die(plural) + Häus(root) + er(plural).
 * Корень/окончание находятся по общему префиксу с формой единственного числа; при сравнении
 * умлаут считается эквивалентным обычной гласной (ä≈a, ö≈o, ü≈u), чтобы Haus→Häuser и Amt→Ämter
 * давали ожидаемую границу "корень / окончание", а не красили всё слово как окончание.
 * Остаточное ограничение: более сложные чередования (напр. полная смена корня) не распознаются —
 * см. ITERATIONS.md.
 */
export function buildPluralParts(
  singular: string,
  pluralPhrase: string,
): WordPart[] | undefined {
  const match = pluralPhrase.match(/^(der|die|das)\s+(.+)$/i);
  const pluralArticle = match ? match[1] : undefined;
  const word = match ? match[2] : pluralPhrase;

  const parts: WordPart[] = [];
  if (pluralArticle) parts.push({ text: `${pluralArticle} `, kind: "plural" });

  let i = 0;
  while (
    i < singular.length &&
    i < word.length &&
    foldUmlaut(singular[i].toLowerCase()) === foldUmlaut(word[i].toLowerCase())
  ) {
    i++;
  }
  const root = word.slice(0, i);
  const suffix = word.slice(i);

  if (root) parts.push({ text: root, kind: "root" });
  if (suffix) parts.push({ text: suffix, kind: "plural" });
  return parts.length ? parts : undefined;
}

/** true, если колонка "Nominativ Pl." содержит пометку, а не реальную форму мн. ч. */
export function isPluralNote(raw: string): boolean {
  return /^(kein|nur)\s+Plural$/i.test(raw.trim());
}
