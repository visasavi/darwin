// Эвристический парсер колонки "Kollokationen" (свободный текст, извлечённый
// из примеров DWDS) в структуру графа коллокаций (раздел 3.1 PROJECT.md).
// Решение принято в итерации 1 (см. ITERATIONS.md): формата
// "партнёр | часть речи | фраза = перевод" в исходной таблице нет,
// поэтому часть речи партнёра и сам партнёр угадываются по форме слова.
// Известное ограничение: фраза иногда без глагола (обрезана при подготовке
// таблицы), а часть речи партнёра — не всегда точна (см. бэклог, пункт №3).

import type { Collocation, PartOfSpeech } from "@/types";

const LEADING_ARTICLES = new Set([
  "der",
  "die",
  "das",
  "den",
  "dem",
  "des",
  "ein",
  "eine",
  "einen",
  "einem",
  "einer",
  "eines",
]);

function stripPunctuation(word: string): string {
  return word.replace(/^[„»«"'(]+/, "").replace(/[),.;:"'»«]+$/, "");
}

function guessPartnerPos(word: string): PartOfSpeech {
  if (/^[A-ZÄÖÜ]/.test(word)) return "noun";
  if (/(en|ern|eln)$/.test(word) && /^[a-zäöüß]/.test(word)) return "verb";
  if (/(ig|lich|isch|bar|los|voll|haft)$/.test(word) && /^[a-zäöüß]/.test(word)) {
    return "adj";
  }
  return "other";
}

function findPartner(fragment: string, lemma: string): { word: string; pos: PartOfSpeech } | undefined {
  const words = fragment
    .split(/\s+/)
    .map(stripPunctuation)
    .filter(Boolean);

  for (const word of words) {
    const lower = word.toLowerCase();
    if (LEADING_ARTICLES.has(lower)) continue;
    if (lower === lemma.toLowerCase()) continue;
    if (word.length < 2) continue;
    return { word, pos: guessPartnerPos(word) };
  }
  return undefined;
}

export function parseCollocations(raw: string | undefined | null, lemma: string): Collocation[] {
  if (!raw) return [];

  const fragments = raw
    .split(";")
    .map((f) => f.trim())
    .filter((f) => f.length > 0 && !f.startsWith("(="));

  const result: Collocation[] = [];
  const seen = new Set<string>();

  for (const fragment of fragments) {
    const partner = findPartner(fragment, lemma);
    if (!partner) continue;

    const key = `${partner.word.toLowerCase()}|${fragment.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);

    result.push({
      partner: partner.word,
      partnerPos: partner.pos,
      text: fragment,
      lang: "de",
    });
  }

  return result;
}
