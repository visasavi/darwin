// Локализация интерфейса (не данных словаря — немецкие примеры/описания всегда
// на немецком, это исходный язык словаря). Три языка интерфейса: DE/RU/AM,
// переключаются флагами (раздел «Дашборд» — см. ITERATIONS.md, итерация 3).
// Видимость строк RU/AM в карточке — отдельная настройка (showRu/showAm),
// не связана с языком интерфейса напрямую.

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { glueOrphans } from "@/lib/typography";

export type UiLang = "de" | "ru" | "am";

export const UI_LANGS: { lang: UiLang; flag: string; label: string }[] = [
  { lang: "de", flag: "🇩🇪", label: "Deutsch" },
  { lang: "am", flag: "🇦🇲", label: "Հայերեն" },
  { lang: "ru", flag: "🇷🇺", label: "Русский" },
];

type StringKey =
  | "searchPlaceholder"
  | "searchAriaLabel"
  | "searchButton"
  | "notFoundTitle"
  | "notFoundSuggestions"
  | "sectionTranslations"
  | "sectionDescription"
  | "sectionExamples"
  | "sectionCollocations"
  | "sectionExtra"
  | "posNoun"
  | "posVerb"
  | "posAdj"
  | "posAdv"
  | "pluralLabel"
  | "genitiveLabel"
  | "sourceLabel"
  | "synonymsLabel"
  | "antonymsLabel"
  | "wordFormationLabel"
  | "topicLabel"
  | "needsReviewTooltip"
  | "levelSourceTooltip"
  | "levelLabel"
  | "levelAboveB1"
  | "levelAboveB1Tooltip"
  | "sectionGrammar"
  | "governmentLabel"
  | "governmentAbbreviations"
  | "caseAkk"
  | "caseDat"
  | "caseGen"
  | "caseNom"
  | "articleDer"
  | "articleDie"
  | "articleDas"
  | "pluralHint"
  | "prefixSepHint"
  | "prefixInsepHint"
  | "rootHint"
  | "suffixHint"
  | "legendTitle"
  | "posFilterAll"
  | "posFilterNoun"
  | "posFilterVerb"
  | "posFilterAdj"
  | "posFilterAdv"
  | "posOther"
  | "moreButton"
  | "listenLabel"
  | "listenLangLabel"
  | "loadError"
  | "showRu"
  | "showAm"
  | "interfaceLangLabel"
  | "visibilityLabel"
  | "categoriesTitle"
  | "categoryHeading"
  | "categoryClear"
  | "brandSubtitle"
  | "statsLine"
  | "previewExpand"
  | "previewClose"
  | "methodsNavLabel"
  | "backToDictionary"
  | "heroEyebrow"
  | "heroHeadlineBold"
  | "heroHeadlineLight"
  | "heroSubtitle"
  | "heroStatWordsLabel"
  | "heroStatMeaningsLabel"
  | "heroCtaMethods"
  | "heroCtaBrowse"
  | "wordOfDayEyebrow"
  | "wordOfDayOpen"
  | "categoryCardWordCount"
  | "crosswordNavLabel"
  | "crosswordPageTitle"
  | "crosswordIntro"
  | "crosswordHintLabel"
  | "crosswordHintAm"
  | "crosswordHintRu"
  | "crosswordHintDe"
  | "crosswordAcross"
  | "crosswordDown"
  | "crosswordCheck"
  | "crosswordClear"
  | "crosswordAllCorrect"
  | "crosswordSomeWrong"
  | "crosswordUnavailable";

const STRINGS: Record<UiLang, Record<StringKey, string>> = {
  ru: {
    searchPlaceholder: "Введите слово…",
    searchAriaLabel: "Поиск слова",
    searchButton: "ОК",
    notFoundTitle: "Слово «{query}» не найдено",
    notFoundSuggestions: "Возможно, вы искали:",
    sectionTranslations: "Переводы",
    sectionDescription: "Описание",
    sectionExamples: "Примеры",
    sectionCollocations: "Коллокации",
    sectionExtra: "Доп. сведения",
    posNoun: "существительное",
    posVerb: "глагол",
    posAdj: "прилагательное",
    posAdv: "наречие",
    pluralLabel: "мн. ч.:",
    genitiveLabel: "род. п.:",
    sourceLabel: "Источник:",
    synonymsLabel: "Синонимы:",
    antonymsLabel: "Антонимы:",
    wordFormationLabel: "Словообразование:",
    topicLabel: "Тема:",
    needsReviewTooltip: "Перевод требует проверки",
    levelSourceTooltip: "Источник уровня: {source}",
    levelLabel: "Уровень {level}",
    levelAboveB1: "выше B1",
    levelAboveB1Tooltip: "Слова нет в списках Goethe-Zertifikat A1–B1",
    sectionGrammar: "Грамматика",
    governmentLabel: "Управление:",
    governmentAbbreviations: "etw. = etwas (что-л.) · jmdn. = jemanden (кого-л., Akk) · jmdm. = jemandem (кому-л., Dat)",
    caseAkk: "Akkusativ, винительный падеж",
    caseDat: "Dativ, дательный падеж",
    caseGen: "Genitiv, родительный падеж",
    caseNom: "Nominativ, именительный падеж",
    articleDer: "der: мужской род",
    articleDie: "die: женский род",
    articleDas: "das: средний род",
    pluralHint: "форма множественного числа",
    prefixSepHint: "отделяемая приставка",
    prefixInsepHint: "неотделяемая приставка",
    rootHint: "корень",
    suffixHint: "суффикс / окончание",
    legendTitle: "Цвета частей слова",
    posFilterAll: "Все",
    posFilterNoun: "сущ.",
    posFilterVerb: "глаг.",
    posFilterAdj: "прил.",
    posFilterAdv: "нареч.",
    posOther: "другое",
    moreButton: "Ещё ({n})",
    listenLabel: "Слушать произношение",
    listenLangLabel: "Слушать ({lang})",
    loadError: "Ошибка загрузки словаря:",
    showRu: "Показывать русский перевод",
    showAm: "Показывать армянский перевод",
    interfaceLangLabel: "Язык интерфейса",
    visibilityLabel: "Показывать переводы",
    categoriesTitle: "Категории",
    categoryHeading: "Категория",
    categoryClear: "Закрыть",
    brandSubtitle: "Немецко-армянско-русский словарь",
    statsLine: "{words} слов · {meanings} значений",
    previewExpand: "Развернуть на весь экран",
    previewClose: "Закрыть предпросмотр",
    methodsNavLabel: "Методы и источники",
    backToDictionary: "← Назад к словарю",
    heroEyebrow: "Словарь",
    heroHeadlineBold: "Немецко-армянско-русский",
    heroHeadlineLight: "словарь труда и общества",
    heroSubtitle:
      "Делаю словарь на основе своей магистерской диссертации: сравниваю, как лексику темы «Труд и общество» подают DWDS, PONS и армянские словари, и дополняю тем, чего не хватало в армянских словарях, — примерами, коллокациями и уровнем по Goethe-Zertifikat.",
    heroStatWordsLabel: "слов в словаре",
    heroStatMeaningsLabel: "отдельных значений",
    heroCtaMethods: "Методы и источники",
    heroCtaBrowse: "Категории — ниже ↓",
    wordOfDayEyebrow: "Слово дня",
    wordOfDayOpen: "Открыть в словаре →",
    categoryCardWordCount: "{count} слов",
    crosswordNavLabel: "Кроссворд дня",
    crosswordPageTitle: "Кроссворд дня",
    crosswordIntro:
      "Разгадайте немецкие слова по подсказке — переводу или описанию. Кроссворд собирается заново каждый день.",
    crosswordHintLabel: "Подсказка:",
    crosswordHintAm: "армянский",
    crosswordHintRu: "русский",
    crosswordHintDe: "нем. описание",
    crosswordAcross: "По горизонтали",
    crosswordDown: "По вертикали",
    crosswordCheck: "Проверить",
    crosswordClear: "Очистить",
    crosswordAllCorrect: "Всё верно! Все {total} слов разгаданы правильно.",
    crosswordSomeWrong: "Есть ошибки: верно {correct} из {total}. Неверные и пустые клетки подсвечены.",
    crosswordUnavailable: "Кроссворд недоступен — попробуйте обновить страницу.",
  },
  de: {
    searchPlaceholder: "Wort eingeben…",
    searchAriaLabel: "Wortsuche",
    searchButton: "OK",
    notFoundTitle: "Wort „{query}“ nicht gefunden",
    notFoundSuggestions: "Meinten Sie:",
    sectionTranslations: "Übersetzungen",
    sectionDescription: "Bedeutung",
    sectionExamples: "Beispiele",
    sectionCollocations: "Kollokationen",
    sectionExtra: "Weitere Informationen",
    posNoun: "Substantiv",
    posVerb: "Verb",
    posAdj: "Adjektiv",
    posAdv: "Adverb",
    pluralLabel: "Pl.:",
    genitiveLabel: "Gen.:",
    sourceLabel: "Quelle:",
    synonymsLabel: "Synonyme:",
    antonymsLabel: "Antonyme:",
    wordFormationLabel: "Wortbildung:",
    topicLabel: "Thema:",
    needsReviewTooltip: "Übersetzung muss geprüft werden",
    levelSourceTooltip: "Niveauquelle: {source}",
    levelLabel: "Niveau {level}",
    levelAboveB1: "über B1",
    levelAboveB1Tooltip: "Das Wort steht nicht in den Goethe-Listen A1–B1",
    sectionGrammar: "Grammatik",
    governmentLabel: "Rektion:",
    governmentAbbreviations: "etw. = etwas · jmdn. = jemanden (Akk) · jmdm. = jemandem (Dat)",
    caseAkk: "Akkusativ",
    caseDat: "Dativ",
    caseGen: "Genitiv",
    caseNom: "Nominativ",
    articleDer: "der: maskulin",
    articleDie: "die: feminin",
    articleDas: "das: neutral",
    pluralHint: "Pluralform",
    prefixSepHint: "trennbares Präfix",
    prefixInsepHint: "untrennbares Präfix",
    rootHint: "Wortstamm",
    suffixHint: "Suffix / Endung",
    legendTitle: "Farben der Wortteile",
    posFilterAll: "Alle",
    posFilterNoun: "Subst.",
    posFilterVerb: "Verb",
    posFilterAdj: "Adj.",
    posFilterAdv: "Adv.",
    posOther: "Sonstiges",
    moreButton: "Mehr ({n})",
    listenLabel: "Aussprache anhören",
    listenLangLabel: "Anhören ({lang})",
    loadError: "Fehler beim Laden des Wörterbuchs:",
    showRu: "Russische Übersetzung anzeigen",
    showAm: "Armenische Übersetzung anzeigen",
    interfaceLangLabel: "Oberflächensprache",
    visibilityLabel: "Übersetzungen anzeigen",
    categoriesTitle: "Kategorien",
    categoryHeading: "Kategorie",
    categoryClear: "Schließen",
    brandSubtitle: "Deutsch-armenisch-russisches Wörterbuch",
    statsLine: "{words} Wörter · {meanings} Bedeutungen",
    previewExpand: "Vollbild öffnen",
    previewClose: "Vorschau schließen",
    methodsNavLabel: "Methoden und Quellen",
    backToDictionary: "← Zurück zum Wörterbuch",
    heroEyebrow: "Wörterbuch",
    heroHeadlineBold: "Deutsch-armenisch-russisches",
    heroHeadlineLight: "Wörterbuch für Arbeit und Gesellschaft",
    heroSubtitle:
      "Dieses Wörterbuch entsteht im Rahmen meiner Masterarbeit: ein Vergleich, wie DWDS, PONS und armenische Wörterbücher den Wortschatz „Arbeit und Gesellschaft“ darstellen — ergänzt um das, was in den armenischen Wörterbüchern fehlte: Beispiele, Kollokationen und das Niveau nach Goethe-Zertifikat.",
    heroStatWordsLabel: "Wörter im Wörterbuch",
    heroStatMeaningsLabel: "Einzelbedeutungen",
    heroCtaMethods: "Methoden und Quellen",
    heroCtaBrowse: "Kategorien weiter unten ↓",
    wordOfDayEyebrow: "Wort des Tages",
    wordOfDayOpen: "Im Wörterbuch öffnen →",
    categoryCardWordCount: "{count} Wörter",
    crosswordNavLabel: "Kreuzworträtsel des Tages",
    crosswordPageTitle: "Kreuzworträtsel des Tages",
    crosswordIntro:
      "Erraten Sie die deutschen Wörter anhand eines Hinweises — einer Übersetzung oder Erklärung. Das Rätsel wird jeden Tag neu zusammengestellt.",
    crosswordHintLabel: "Hinweis:",
    crosswordHintAm: "Armenisch",
    crosswordHintRu: "Russisch",
    crosswordHintDe: "dt. Erklärung",
    crosswordAcross: "Waagerecht",
    crosswordDown: "Senkrecht",
    crosswordCheck: "Prüfen",
    crosswordClear: "Löschen",
    crosswordAllCorrect: "Alles richtig! Alle {total} Wörter korrekt gelöst.",
    crosswordSomeWrong: "Es gibt Fehler: {correct} von {total} richtig. Falsche und leere Felder sind markiert.",
    crosswordUnavailable: "Rätsel nicht verfügbar — bitte Seite neu laden.",
  },
  am: {
    searchPlaceholder: "Մուտքագրեք բառը…",
    searchAriaLabel: "Բառի որոնում",
    searchButton: "OK",
    notFoundTitle: "«{query}» բառը չի գտնվել",
    notFoundSuggestions: "Միգուցե փնտրում էիք՝",
    sectionTranslations: "Թարգմանություններ",
    sectionDescription: "Բացատրություն",
    sectionExamples: "Օրինակներ",
    sectionCollocations: "Բառակապակցություններ",
    sectionExtra: "Լրացուցիչ տեղեկություն",
    posNoun: "գոյական",
    posVerb: "բայ",
    posAdj: "ածական",
    posAdv: "մակբայ",
    pluralLabel: "հոգն.՝",
    genitiveLabel: "սեռ.՝",
    sourceLabel: "Աղբյուր՝",
    synonymsLabel: "Հոմանիշներ՝",
    antonymsLabel: "Հականիշներ՝",
    wordFormationLabel: "Բառակազմություն՝",
    topicLabel: "Թեմա՝",
    needsReviewTooltip: "Թարգմանությունը ստուգման կարիք ունի",
    levelSourceTooltip: "Մակարդակի աղբյուրը՝ {source}",
    levelLabel: "Մակարդակ {level}",
    levelAboveB1: "B1-ից բարձր",
    levelAboveB1Tooltip: "Բառը չկա Goethe-Zertifikat A1–B1 բառացանկերում",
    sectionGrammar: "Քերականություն",
    governmentLabel: "Խնդրառություն՝",
    governmentAbbreviations: "etw. = etwas (ինչ-որ բան) · jmdn. = jemanden (ինչ-որ մեկին, Akk) · jmdm. = jemandem (ինչ-որ մեկին, Dat)",
    caseAkk: "Akkusativ, հայցական հոլով",
    caseDat: "Dativ, տրական հոլով",
    caseGen: "Genitiv, սեռական հոլով",
    caseNom: "Nominativ, ուղղական հոլով",
    articleDer: "der՝ արական սեռ",
    articleDie: "die՝ իգական սեռ",
    articleDas: "das՝ չեզոք սեռ",
    pluralHint: "հոգնակի ձև",
    prefixSepHint: "անջատվող նախածանց",
    prefixInsepHint: "անանջատ նախածանց",
    rootHint: "արմատ",
    suffixHint: "վերջածանց / վերջավորություն",
    legendTitle: "Բառամասերի գույները",
    posFilterAll: "Բոլորը",
    posFilterNoun: "գոյ.",
    posFilterVerb: "բայ",
    posFilterAdj: "ած.",
    posFilterAdv: "մակբ.",
    posOther: "այլ",
    moreButton: "Ավելին ({n})",
    listenLabel: "Լսել արտասանությունը",
    listenLangLabel: "Լսել ({lang})",
    loadError: "Բառարանի բեռնման սխալ՝",
    showRu: "Ցուցադրել ռուսերեն թարգմանությունը",
    showAm: "Ցուցադրել հայերեն թարգմանությունը",
    interfaceLangLabel: "Ինտերֆեյսի լեզուն",
    visibilityLabel: "Ցուցադրել թարգմանությունները",
    categoriesTitle: "Կատեգորիաներ",
    categoryHeading: "Կատեգորիա",
    categoryClear: "Փակել",
    brandSubtitle: "Գերմաներեն-հայերեն-ռուսերեն բառարան",
    statsLine: "{words} բառ · {meanings} իմաստ",
    previewExpand: "Բացել լիաէկրան",
    previewClose: "Փակել նախադիտումը",
    methodsNavLabel: "Մեթոդներ և աղբյուրներ",
    backToDictionary: "← Վերադառնալ բառարան",
    heroEyebrow: "Բառարան",
    heroHeadlineBold: "Գերմաներեն-հայերեն-ռուսերեն",
    heroHeadlineLight: "բառարան՝ աշխատանքի և հասարակության մասին",
    heroSubtitle:
      "Այս բառարանը ստեղծվում է իմ մագիստրոսական թեզի շրջանակում՝ համեմատելով, թե ինչպես է «Աշխատանք և հասարակություն» թեմայի բառապաշարը ներկայացված DWDS, PONS և հայերեն բառարաններում՝ լրացնելով այն, ինչ պակասում էր հայերեն բառարաններում՝ օրինակներով, բառակապակցություններով և մակարդակով ըստ Goethe-Zertifikat-ի։",
    heroStatWordsLabel: "բառ բառարանում",
    heroStatMeaningsLabel: "առանձին իմաստ",
    heroCtaMethods: "Մեթոդներ և աղբյուրներ",
    heroCtaBrowse: "Կատեգորիաները՝ ներքևում ↓",
    wordOfDayEyebrow: "Օրվա բառը",
    wordOfDayOpen: "Բացել բառարանում →",
    categoryCardWordCount: "{count} բառ",
    crosswordNavLabel: "Օրվա խաչբառը",
    crosswordPageTitle: "Օրվա խաչբառը",
    crosswordIntro:
      "Գուշակեք գերմաներեն բառերը հուշումով՝ թարգմանությամբ կամ բացատրությամբ։ Խաչբառը նորովի է կազմվում ամեն օր։",
    crosswordHintLabel: "Հուշում՝",
    crosswordHintAm: "հայերեն",
    crosswordHintRu: "ռուսերեն",
    crosswordHintDe: "գերմ. բացատրություն",
    crosswordAcross: "Հորիզոնական",
    crosswordDown: "Ուղղահայաց",
    crosswordCheck: "Ստուգել",
    crosswordClear: "Մաքրել",
    crosswordAllCorrect: "Ամեն ինչ ճիշտ է։ Բոլոր {total} բառերը ճիշտ են լուծված։",
    crosswordSomeWrong: "Կան սխալներ՝ ճիշտ է {correct}-ը {total}-ից։ Սխալ ու դատարկ վանդակները նշված են։",
    crosswordUnavailable: "Խաչբառը հասանելի չէ․ փորձեք թարմացնել էջը։",
  },
};

function format(template: string, vars?: Record<string, string>): string {
  const filled = vars ? template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`) : template;
  return glueOrphans(filled);
}

interface I18nContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  t: (key: StringKey, vars?: Record<string, string>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

const STORAGE_KEY = "dictionary.uiLang";

function readStoredLang(): UiLang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "de" || stored === "ru" || stored === "am") return stored;
  } catch {
    // localStorage недоступен (приватный режим и т.п.) — используем язык по умолчанию
  }
  return "ru";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<UiLang>(readStoredLang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // игнорируем — не критично, если язык не сохранится между визитами
    }
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      t: (key, vars) => format(STRINGS[lang][key], vars),
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n должен вызываться внутри I18nProvider");
  return ctx;
}
