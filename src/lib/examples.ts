// Разбивает колонку "Beispiel (DE)" на настоящие примеры-предложения и короткие
// коллокации-фразы (решение итерации 2, см. ITERATIONS.md). Колонка "Kollokationen"
// исходной таблицы не используется: она получена автоматическим (и не всегда верным)
// обрезанием той же колонки "Beispiel (DE)" и местами теряет данные или склеивает
// случайные фрагменты реальных предложений как будто это коллокации.
//
// Эвристика классификации фрагмента (между ";"):
// - это ПРЕДЛОЖЕНИЕ (идёт в examplesDe), если оно длинное (>100 символов), либо
//   заканчивается точкой/!/?/»  (настоящая цитата из корпуса DWDS), либо содержит
//   редакторскую вставку в квадратных скобках "[...]" и достаточно длинное (>40 симв.) —
//   такие вставки типичны для цитат, а не для словарных коллокаций;
// - иначе это КОЛЛОКАЦИЯ (короткая словарная фраза вроде "eine abgebaute Strecke").

export type ExampleFragmentKind = "sentence" | "phrase";

const SENTENCE_END = /[.!?»]$/;
const LONG_SENTENCE_LENGTH = 100;
const BRACKET_SENTENCE_MIN_LENGTH = 40;

export function classifyFragment(fragment: string): ExampleFragmentKind {
  const trimmed = fragment.trim();
  if (trimmed.length > LONG_SENTENCE_LENGTH) return "sentence";
  if (SENTENCE_END.test(trimmed)) return "sentence";
  if (trimmed.includes("[") && trimmed.length > BRACKET_SENTENCE_MIN_LENGTH) return "sentence";
  return "phrase";
}

export interface SplitResult {
  sentences: string[];
  phrases: string[];
}

export function splitBeispiel(beispielDe: string | undefined | null): SplitResult {
  if (!beispielDe) return { sentences: [], phrases: [] };

  const fragments = beispielDe
    .split(";")
    .map((f) => f.trim())
    .filter(Boolean);

  const sentences: string[] = [];
  const phrases: string[] = [];

  for (const fragment of fragments) {
    if (classifyFragment(fragment) === "sentence") sentences.push(fragment);
    else phrases.push(fragment);
  }

  return { sentences, phrases };
}
