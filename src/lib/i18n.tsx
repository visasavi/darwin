// Локализация интерфейса (не данных словаря — немецкие примеры/описания всегда
// на немецком, это исходный язык словаря). Три языка интерфейса: DE/RU/AM,
// переключаются флагами (раздел «Дашборд» — см. ITERATIONS.md, итерация 3).
// Видимость строк RU/AM в карточке — отдельная настройка (showRu/showAm),
// не связана с языком интерфейса напрямую.

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type UiLang = "de" | "ru" | "am";

export const UI_LANGS: { lang: UiLang; flag: string; label: string }[] = [
  { lang: "de", flag: "🇩🇪", label: "Deutsch" },
  { lang: "ru", flag: "🇷🇺", label: "Русский" },
  { lang: "am", flag: "🇦🇲", label: "Հայերեն" },
];

type StringKey =
  | "searchPlaceholder"
  | "searchAriaLabel"
  | "searchButton"
  | "emptyState"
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
  | "tocTitle"
  | "tocTranslations"
  | "tocDescription"
  | "tocExamples"
  | "tocCollocations"
  | "tocExtra"
  | "interfaceLangLabel"
  | "visibilityLabel"
  | "categoriesTitle"
  | "categoryHeading"
  | "categoryClear";

const STRINGS: Record<UiLang, Record<StringKey, string>> = {
  ru: {
    searchPlaceholder: "Введите слово…",
    searchAriaLabel: "Поиск слова",
    searchButton: "ОК",
    emptyState: "Введите слово на немецком, русском или армянском",
    notFoundTitle: "Слово «{query}» не найдено",
    notFoundSuggestions: "Возможно, вы искали:",
    sectionTranslations: "ПЕРЕВОДЫ",
    sectionDescription: "ОПИСАНИЕ",
    sectionExamples: "ПРИМЕРЫ",
    sectionCollocations: "КОЛЛОКАЦИИ",
    sectionExtra: "ДОП. СВЕДЕНИЯ",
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
    tocTitle: "Содержание",
    tocTranslations: "Переводы",
    tocDescription: "Описание",
    tocExamples: "Примеры",
    tocCollocations: "Коллокации",
    tocExtra: "Доп. сведения",
    interfaceLangLabel: "Язык интерфейса",
    visibilityLabel: "Показывать переводы",
    categoriesTitle: "Категории",
    categoryHeading: "Категория",
    categoryClear: "Закрыть",
  },
  de: {
    searchPlaceholder: "Wort eingeben…",
    searchAriaLabel: "Wortsuche",
    searchButton: "OK",
    emptyState: "Geben Sie ein Wort auf Deutsch, Russisch oder Armenisch ein",
    notFoundTitle: "Wort „{query}“ nicht gefunden",
    notFoundSuggestions: "Meinten Sie:",
    sectionTranslations: "ÜBERSETZUNGEN",
    sectionDescription: "BEDEUTUNG",
    sectionExamples: "BEISPIELE",
    sectionCollocations: "KOLLOKATIONEN",
    sectionExtra: "WEITERE INFORMATIONEN",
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
    tocTitle: "Inhalt",
    tocTranslations: "Übersetzungen",
    tocDescription: "Bedeutung",
    tocExamples: "Beispiele",
    tocCollocations: "Kollokationen",
    tocExtra: "Weitere Informationen",
    interfaceLangLabel: "Oberflächensprache",
    visibilityLabel: "Übersetzungen anzeigen",
    categoriesTitle: "Kategorien",
    categoryHeading: "Kategorie",
    categoryClear: "Schließen",
  },
  am: {
    searchPlaceholder: "Մուտքագրեք բառը…",
    searchAriaLabel: "Բառի որոնում",
    searchButton: "OK",
    emptyState: "Մուտքագրեք բառ գերմաներեն, ռուսերեն կամ հայերեն",
    notFoundTitle: "«{query}» բառը չի գտնվել",
    notFoundSuggestions: "Միգուցե փնտրում էիք՝",
    sectionTranslations: "ԹԱՐԳՄԱՆՈՒԹՅՈՒՆՆԵՐ",
    sectionDescription: "ԲԱՑԱՏՐՈՒԹՅՈՒՆ",
    sectionExamples: "ՕՐԻՆԱԿՆԵՐ",
    sectionCollocations: "ԲԱՌԱԿԱՊԱԿՑՈՒԹՅՈՒՆՆԵՐ",
    sectionExtra: "ԼՐԱՑՈՒՑԻՉ ՏԵՂԵԿՈՒԹՅՈՒՆ",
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
    tocTitle: "Բովանդակություն",
    tocTranslations: "Թարգմանություններ",
    tocDescription: "Բացատրություն",
    tocExamples: "Օրինակներ",
    tocCollocations: "Բառակապակցություններ",
    tocExtra: "Լրացուցիչ տեղեկություն",
    interfaceLangLabel: "Ինտերֆեյսի լեզուն",
    visibilityLabel: "Ցուցադրել թարգմանությունները",
    categoriesTitle: "Կատեգորիաներ",
    categoryHeading: "Կատեգորիա",
    categoryClear: "Փակել",
  },
};

function format(template: string, vars?: Record<string, string>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`);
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
