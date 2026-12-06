// Модель данных приложения. Источник — таблица data-source/words.xlsx,
// конвертируется скриптом scripts/build-data.ts в public/data/words.json.
// Языки: DE (немецкий, заглавное слово) · RU (русский) · AM (армянский).

export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Lang = "de" | "ru" | "am";

export type PartOfSpeech = "noun" | "verb" | "adj" | "adv" | "other";

export type PartKind =
  | "article"
  | "plural"
  | "prefix-sep"
  | "prefix-insep"
  | "root"
  | "suffix";

export interface WordPart {
  text: string;
  kind: PartKind;
  gender?: "der" | "die" | "das"; // только для kind = "article"
}

export interface Example {
  text: string; // предложение на немецком
  translation?: string; // перевод на армянский, если есть в данных
  lang: "de";
}

export interface Collocation {
  partner: string; // слово-узел на графе
  partnerPos: PartOfSpeech;
  text: string; // полная фраза-коллокация
  translation?: string;
  lang: "de";
}

export interface Level {
  goethe?: CefrLevel; // из CEFR (Goethe) — приоритетный источник
  netzverb?: CefrLevel; // из Niveau (Netzverb) — запасной источник
  display?: CefrLevel; // goethe ?? netzverb; отсутствует, если слово не входит ни в один список
}

export interface VerbInfo {
  present?: string; // Präsens
  preterite?: string; // Präteritum
  participle?: string; // Partizip II
  auxiliary?: string; // Hilfsverb
  separablePrefix?: string;
  separable?: boolean;
  government?: string; // Rektion, напр. "+Akk (etw.)"
  reflexive?: boolean;
  reflexiveNote?: string; // исходный текст колонки Reflexiv, напр. "да (sich + Dat, reziprok)"
}

export interface AdjectiveInfo {
  comparative?: string;
  superlative?: string;
}

export interface DeInfo {
  word: string;
  article?: "der" | "die" | "das";
  genus?: string; // сырое значение Genus (в т.ч. "Plural" для pluralia tantum)
  genitive?: string;
  plural?: string;
  pluralNote?: string; // "kein Plural" / "nur Plural"
  parts?: WordPart[];
  pluralParts?: WordPart[];
  transcription?: string;
  audio?: string;
  verb?: VerbInfo;
  adjective?: AdjectiveInfo;
}

export interface RuInfo {
  word: string;
  domain?: string; // Область применения
  audio?: string;
}

export interface AmInfo {
  word: string;
  domain?: string; // Կիրառման ոլորտ (AM)
  styleNote?: string; // Ոճական նշում (AM)
  needsReview?: boolean; // Проверить (AM)
  audio?: string;
}

export interface WordEntry {
  id: string;
  lemma: string;
  homonym?: string;
  meaningNumber?: string; // Bed.-Nr.
  pos: PartOfSpeech;
  posRaw?: string; // исходное Wortart
  level: Level;
  de: DeInfo;
  ru: RuInfo;
  am: AmInfo;
  description: string; // краткое значение (Bedeutung (DE) — в данных нет описания на русском)
  styleLevel?: string; // Stilebene
  subjectField?: string; // Fachgebiet
  note?: string; // Пояснение (нет эквивалента)
  examplesDe: Example[];
  collocations: Collocation[];
  synonyms?: string; // Synonyme — свободный текст (не всегда список слов)
  antonyms?: string; // Antonyme — свободный текст
  wordFormation?: string; // Wortbildung, напр. "ab + Berufung"
  tags?: string[];
  slug: string;
  // Откуда взят пример: для большинства строк — колонка Quelle ("DWDS: dwds.de/wb/abbauen"),
  // для примеров, добавленных вручную из открытых источников (итерация 4, см. ITERATIONS.md) —
  // конкретная статья/страница с полным названием и ссылкой. Без url — значит статьи/ссылки нет
  // (например, "нет статьи-толкования в DWDS (только корпус)"), показываем label как текст.
  source?: { label: string; url?: string };
}

export interface WordsData {
  generatedAt: string;
  sourceFile: string;
  count: number;
  entries: WordEntry[];
}
