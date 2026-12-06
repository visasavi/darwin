// Эвристический парсер коротких словарных фраз (после src/lib/examples.ts
// отделил их от настоящих предложений) в структуру графа коллокаций
// (раздел 3.1 PROJECT.md). Формата "партнёр | часть речи | фраза = перевод"
// в исходной таблице нет, поэтому часть речи партнёра и сам партнёр
// угадываются по форме слова. Известное ограничение: часть речи партнёра —
// не всегда точна (см. бэклог, пункт №3 в ITERATIONS.md).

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

// Предлоги, словарные заглушки (jmdn./etw. = "кого-то"/"что-то") и прочие
// служебные слова — не годятся в партнёры графа, даже если это не артикль.
const STOPWORDS = new Set([
  ...LEADING_ARTICLES,
  "jmd",
  "jmds",
  "jmdm",
  "jmdn",
  "etw",
  "sich",
  "man",
  "von",
  "vom",
  "zu",
  "zur",
  "zum",
  "an",
  "am",
  "mit",
  "für",
  "bei",
  "beim",
  "auf",
  "im",
  "aus",
  "nach",
  "über",
  "unter",
  "vor",
  "durch",
  "um",
  "als",
  "wie",
  "dass",
  "daß",
  "und",
  "oder",
  "nicht",
  "o",
  "ä",
  "bzw",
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
  const candidates = fragment
    .split(/\s+/)
    .map(stripPunctuation)
    .filter(Boolean)
    .filter((word) => {
      const lower = word.toLowerCase();
      return !STOPWORDS.has(lower) && lower !== lemma.toLowerCase() && word.length >= 2;
    });

  if (candidates.length === 0) return undefined;

  // Приоритет — слову с заглавной буквы: по правилам немецкого это существительное,
  // самый надёжный и самый полезный для графа партнёр.
  const noun = candidates.find((word) => /^[A-ZÄÖÜ]/.test(word));
  const chosen = noun ?? candidates[0];
  return { word: chosen, pos: guessPartnerPos(chosen) };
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
