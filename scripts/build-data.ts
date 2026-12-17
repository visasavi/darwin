// Таблица (data-source/words.xlsx) → public/data/words.json.
// Запуск: npm run build:data          — весь словарь (8669+ строк; с итерации 7 это режим по умолчанию)
//         npm run build:data:sample   — только первые 100 строк (проверены вручную, итерации 1–6)
//
// Источник — лист "Wörterbuch" книги data-source/words.xlsx. Формат колонок
// описан в легенде листа "Легенда" исходной книги и в ITERATIONS.md (раздел
// «Принятые решения»). Если формат таблицы автора изменится, нужно менять
// только этот файл — модель данных (src/types.ts) остаётся прежней.
//
// data-source/corrections.json — точечные ручные правки поверх таблицы (по ID),
// не трогающие сам xlsx; см. функцию applyCorrections ниже и ITERATIONS.md.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";

import { buildDeParts, buildPluralParts, isPluralNote, parseSeparablePrefix } from "../src/lib/parts.ts";
import { parseCollocations } from "../src/lib/collocations.ts";
import { splitBeispiel } from "../src/lib/examples.ts";
import type {
  AmInfo,
  CefrLevel,
  DeInfo,
  Level,
  PartOfSpeech,
  RuInfo,
  WordEntry,
  WordsData,
} from "../src/types.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SOURCE_PATH = path.join(ROOT, "data-source", "words.xlsx");
const SAMPLE_IDS_PATH = path.join(ROOT, "data-source", "sample-ids.json");
const CORRECTIONS_PATH = path.join(ROOT, "data-source", "corrections.json");
// additions.json — новые значения, которых нет в таблице (вставляются после записи-ключа).
const ADDITIONS_PATH = path.join(ROOT, "data-source", "additions.json");
const OUTPUT_PATH = path.join(ROOT, "public", "data", "words.json");

const FULL = process.argv.includes("--full");

type RawRow = Record<string, unknown>;

interface Warning {
  row: number;
  id: string;
  message: string;
}

const warnings: Warning[] = [];

function str(row: RawRow, column: string): string | undefined {
  const value = row[column];
  if (value === undefined || value === null) return undefined;
  const text = String(value).trim();
  return text.length ? text : undefined;
}

const POS_MAP: Record<string, PartOfSpeech> = {
  "Substantiv": "noun",
  "Verb": "verb",
  "Adjektiv": "adj",
  "partizipiales Adjektiv": "adj",
  "Adverb": "adv",
  "Präposition": "other",
};

const CEFR_LEVELS = new Set<string>(["A1", "A2", "B1", "B2", "C1", "C2"]);

function cefr(value: string | undefined, rowNum: number, id: string, column: string): CefrLevel | undefined {
  if (!value) return undefined;
  if (!CEFR_LEVELS.has(value)) {
    warnings.push({ row: rowNum, id, message: `неизвестный уровень CEFR в колонке "${column}": "${value}"` });
    return undefined;
  }
  return value as CefrLevel;
}

function parseLevel(row: RawRow, rowNum: number, id: string): Level {
  const goethe = cefr(str(row, "CEFR (Goethe)"), rowNum, id, "CEFR (Goethe)");
  const netzverb = cefr(str(row, "Niveau (Netzverb)"), rowNum, id, "Niveau (Netzverb)");
  return { goethe, netzverb, display: goethe ?? netzverb };
}

function parseArticle(raw: string | undefined): "der" | "die" | "das" | undefined {
  if (raw === "der" || raw === "die" || raw === "das") return raw;
  return undefined;
}

function parseDe(row: RawRow, rowNum: number, id: string, lemma: string, displayWord: string): DeInfo {
  const article = parseArticle(str(row, "Artikel"));
  const pluralRaw = str(row, "Nominativ Pl.");

  let plural: string | undefined;
  let pluralNote: string | undefined;
  if (pluralRaw) {
    if (isPluralNote(pluralRaw)) pluralNote = pluralRaw;
    else plural = pluralRaw;
  }

  const prefixInfo = parseSeparablePrefix(str(row, "Trennbares Präfix"));
  const reflexiveRaw = str(row, "Reflexiv");
  const comparative = str(row, "Komparativ");
  const superlative = str(row, "Superlativ");

  const hasVerbInfo =
    str(row, "Präsens") ||
    str(row, "Präteritum") ||
    str(row, "Partizip II") ||
    str(row, "Hilfsverb") ||
    prefixInfo ||
    str(row, "Rektion") ||
    reflexiveRaw;

  return {
    word: displayWord,
    article,
    genus: str(row, "Genus"),
    genitive: str(row, "Genitiv Sg."),
    plural,
    pluralNote,
    parts: buildDeParts(displayWord, article, prefixInfo),
    pluralParts: plural ? buildPluralParts(displayWord, plural) : undefined,
    transcription: str(row, "IPA"),
    verb: hasVerbInfo
      ? {
          present: str(row, "Präsens"),
          preterite: str(row, "Präteritum"),
          participle: str(row, "Partizip II"),
          auxiliary: str(row, "Hilfsverb"),
          separablePrefix: prefixInfo?.prefix,
          separable: prefixInfo?.separable,
          government: str(row, "Rektion"),
          reflexive: reflexiveRaw ? /^(да|auch reflexiv)/i.test(reflexiveRaw) : undefined,
          reflexiveNote: reflexiveRaw,
        }
      : undefined,
    adjective:
      comparative || superlative ? { comparative, superlative } : undefined,
  };
}

function parseRu(row: RawRow, rowNum: number, id: string): RuInfo {
  const word = str(row, "Русский перевод");
  if (!word) warnings.push({ row: rowNum, id, message: "нет русского перевода" });
  return { word: word ?? "", domain: str(row, "Область применения") };
}

function parseAm(row: RawRow, rowNum: number, id: string): AmInfo {
  const word = str(row, "Армянский перевод");
  if (!word) warnings.push({ row: rowNum, id, message: "нет армянского перевода" });
  return {
    word: word ?? "",
    domain: str(row, "Կիրառման ոլորտ (AM)"),
    styleNote: str(row, "Ոճական նշում (AM)"),
    needsReview: Boolean(str(row, "Проверить (AM)")),
  };
}

function buildExamplesAndCollocations(
  row: RawRow,
  lemma: string,
): { examplesDe: WordEntry["examplesDe"]; collocations: WordEntry["collocations"] } {
  const raw = str(row, "Beispiel (DE)");
  const { sentences, phrases } = splitBeispiel(raw);
  const examplesDe = sentences.map((text) => ({ text, lang: "de" as const }));
  const collocations = parseCollocations(phrases.join("; "), lemma);
  return { examplesDe, collocations };
}

// Некоторые строки таблицы описывают не сам глагол, а прилагательное значение его
// причастия (DWDS документирует это как под-значение глагола). Таблица помечает это
// текстом "(im Partizip I)"/"(im Partizip II)" в начале Bedeutung (DE), но Wortart
// при этом остаётся "Verb" — это и есть ошибка, о которой речь в ITERATIONS.md
// (итерация 2, «часть речи abbauen vs abgebaut»). Обнаружено во всей таблице:
// 3 строки из 8669 (редко, но системно) — чиним автоматически, а не только в
// проверяемых вручную первых 100 строках.
const PARTICIPLE_II_PREFIX = /^\(im Partizip II\)\s*/i;
const PARTICIPLE_I_PREFIX = /^\(im Partizip I\)\s*/i;

function detectParticipleAdjective(
  bedeutung: string,
  lemma: string,
  partizipII: string | undefined,
): { word: string; cleanedDescription: string } | undefined {
  if (PARTICIPLE_II_PREFIX.test(bedeutung)) {
    const match = partizipII?.match(/^(?:hat|ist|sind|haben)\s+(.+)$/i);
    return {
      word: match ? match[1] : (partizipII ?? lemma),
      cleanedDescription: bedeutung.replace(PARTICIPLE_II_PREFIX, ""),
    };
  }
  if (PARTICIPLE_I_PREFIX.test(bedeutung)) {
    return {
      word: `${lemma}d`, // немецкое правило: Partizip I = инфинитив + "d"
      cleanedDescription: bedeutung.replace(PARTICIPLE_I_PREFIX, ""),
    };
  }
  return undefined;
}

function parseTags(row: RawRow): string[] | undefined {
  const raw = str(row, "Tags");
  if (!raw) return undefined;
  return raw.split(",").map((t) => t.trim()).filter(Boolean);
}

function parseSource(row: RawRow): WordEntry["source"] {
  const raw = str(row, "Quelle");
  if (!raw) return undefined;
  const match = raw.match(/^DWDS:\s*(\S+)$/);
  if (match) return { label: raw, url: `https://${match[1]}` };
  return { label: raw }; // напр. "нет статьи-толкования в DWDS (только корпус)" — без ссылки
}

function buildEntry(row: RawRow, rowNum: number): WordEntry | undefined {
  const id = str(row, "ID");
  const lemma = str(row, "Lemma");
  if (!id || !lemma) {
    warnings.push({ row: rowNum, id: id ?? `строка ${rowNum}`, message: "пропущен ID или Lemma — строка пропущена" });
    return undefined;
  }

  let wortart = str(row, "Wortart");
  let description = str(row, "Bedeutung (DE)");
  let displayWord = lemma;

  if (wortart === "Verb" && description) {
    const participle = detectParticipleAdjective(description, lemma, str(row, "Partizip II"));
    if (participle) {
      warnings.push({
        row: rowNum,
        id,
        message: `часть речи исправлена автоматически: "Verb" → "partizipiales Adjektiv" (значение относится к причастию "${participle.word}", не к глаголу "${lemma}")`,
      });
      wortart = "partizipiales Adjektiv";
      description = participle.cleanedDescription;
      displayWord = participle.word;
    }
  }

  const pos = wortart ? POS_MAP[wortart] : undefined;
  if (wortart && !pos) {
    warnings.push({ row: rowNum, id, message: `неизвестная часть речи "${wortart}", использовано "other"` });
  }

  if (!description) warnings.push({ row: rowNum, id, message: "нет значения (Bedeutung (DE))" });

  const slug = str(row, "Slug") ?? id.toLowerCase();
  const { examplesDe, collocations } = buildExamplesAndCollocations(row, lemma);

  return {
    id,
    lemma,
    homonym: str(row, "Homonym"),
    meaningNumber: str(row, "Bed.-Nr."),
    pos: pos ?? "other",
    posRaw: wortart,
    level: parseLevel(row, rowNum, id),
    de: parseDe(row, rowNum, id, lemma, displayWord),
    ru: parseRu(row, rowNum, id),
    am: parseAm(row, rowNum, id),
    description: description ?? "",
    styleLevel: str(row, "Stilebene"),
    subjectField: str(row, "Fachgebiet"),
    note: str(row, "Пояснение (нет эквивалента)"),
    examplesDe,
    collocations,
    synonyms: str(row, "Synonyme"),
    antonyms: str(row, "Antonyme"),
    wordFormation: str(row, "Wortbildung"),
    tags: parseTags(row),
    slug,
    source: parseSource(row),
  };
}

function applyCorrections(entry: WordEntry, corrections: Record<string, Record<string, unknown>>): WordEntry {
  const fix = corrections[entry.id];
  if (!fix) return entry;

  const result: Record<string, unknown> = JSON.parse(JSON.stringify(entry));
  for (const [dotPath, value] of Object.entries(fix)) {
    if (dotPath.startsWith("_")) continue; // метаданные вроде "_reason", не поле данных
    const segments = dotPath.split(".");
    let target = result;
    for (let i = 0; i < segments.length - 1; i++) {
      target = target[segments[i]] as Record<string, unknown>;
    }
    target[segments[segments.length - 1]] = value;
  }
  return result as unknown as WordEntry;
}

function main() {
  if (!fs.existsSync(SOURCE_PATH)) {
    console.error(`Не найден исходный файл: ${SOURCE_PATH}`);
    process.exit(1);
  }

  const workbook = XLSX.readFile(SOURCE_PATH);
  const sheet = workbook.Sheets["Wörterbuch"];
  if (!sheet) {
    console.error('В книге нет листа "Wörterbuch"');
    process.exit(1);
  }

  const rows = XLSX.utils.sheet_to_json<RawRow>(sheet, { defval: undefined });

  let selected = rows.map((row, i) => ({ row, rowNum: i + 2 })); // +2: заголовок + 1-based

  if (!FULL) {
    if (!fs.existsSync(SAMPLE_IDS_PATH)) {
      console.error(
        `Нет файла ${SAMPLE_IDS_PATH}. Запустите с --full для полного словаря, либо создайте подвыборку.`,
      );
      process.exit(1);
    }
    const sampleIds = new Set<string>(JSON.parse(fs.readFileSync(SAMPLE_IDS_PATH, "utf-8")));
    selected = selected.filter(({ row }) => sampleIds.has(String(row.ID)));
  }

  const corrections: Record<string, Record<string, unknown>> = fs.existsSync(CORRECTIONS_PATH)
    ? JSON.parse(fs.readFileSync(CORRECTIONS_PATH, "utf-8"))
    : {};

  const additions: Record<string, unknown> = fs.existsSync(ADDITIONS_PATH)
    ? JSON.parse(fs.readFileSync(ADDITIONS_PATH, "utf-8"))
    : {};

  const entries: WordEntry[] = [];
  for (const { row, rowNum } of selected) {
    const entry = buildEntry(row, rowNum);
    if (!entry) continue;
    // "_remove": true — значение убрано автором словаря.
    if (!corrections[entry.id]?._remove) entries.push(applyCorrections(entry, corrections));
    if (FULL) entries.push(...((additions[entry.id] as WordEntry[] | undefined) ?? []));
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  const data: WordsData = {
    generatedAt: new Date().toISOString(),
    sourceFile: path.relative(ROOT, SOURCE_PATH),
    count: entries.length,
    entries,
  };
  // Без отступов: на полном словаре (8669+ записей) форматированный JSON занимает
  // на треть больше места без всякой пользы — его никто не читает глазами.
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(data), "utf-8");

  console.log(`Режим: ${FULL ? "полный словарь" : "первые 100 строк таблицы (проверены вручную, см. ITERATIONS.md)"}`);
  console.log(`Строк в таблице: ${rows.length}, обработано: ${selected.length}, записей сохранено: ${entries.length}`);
  console.log(`Записано: ${path.relative(ROOT, OUTPUT_PATH)}`);

  if (warnings.length) {
    console.log(`\nПредупреждения (${warnings.length}):`);
    for (const w of warnings.slice(0, 50)) {
      console.log(`  строка ${w.row} [${w.id}]: ${w.message}`);
    }
    if (warnings.length > 50) {
      console.log(`  …и ещё ${warnings.length - 50}`);
    }
  }
}

main();
