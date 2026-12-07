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
  | "wordOfDayStyleLabel"
  | "wordOfDayStyleGlass"
  | "wordOfDayStyleBold";

const STRINGS: Record<UiLang, Record<StringKey, string>> = {
  ru: {
    searchPlaceholder: "Введите слово…",
    searchAriaLabel: "Поиск слова",
    searchButton: "ОК",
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
    heroEyebrow: "СЛОВАРЬ",
    heroHeadlineBold: "Немецко-армянский",
    heroHeadlineLight: "словарь труда и общества",
    heroSubtitle:
      "Делаю словарь на основе своей магистерской диссертации: сравниваю, как лексику темы «Труд и общество» подают DWDS, PONS и армянские словари, и достраиваю то, чего там не хватает — с примерами, коллокациями и уровнем по Goethe-Zertifikat.",
    heroStatWordsLabel: "слов в словаре",
    heroStatMeaningsLabel: "отдельных значений",
    heroCtaMethods: "Методы и источники",
    heroCtaBrowse: "Листайте категории слева →",
    wordOfDayEyebrow: "Слово дня",
    wordOfDayOpen: "Открыть в словаре →",
    wordOfDayStyleLabel: "Вид карточки",
    wordOfDayStyleGlass: "Стекло",
    wordOfDayStyleBold: "Яркий",
  },
  de: {
    searchPlaceholder: "Wort eingeben…",
    searchAriaLabel: "Wortsuche",
    searchButton: "OK",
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
    heroEyebrow: "WÖRTERBUCH",
    heroHeadlineBold: "Deutsch-armenisches",
    heroHeadlineLight: "Wörterbuch für Arbeit und Gesellschaft",
    heroSubtitle:
      "Dieses Wörterbuch entsteht im Rahmen meiner Masterarbeit: ein Vergleich, wie DWDS, PONS und armenische Wörterbücher den Wortschatz „Arbeit und Gesellschaft“ darstellen — ergänzt um das, was dort fehlt: Beispiele, Kollokationen und das Niveau nach Goethe-Zertifikat.",
    heroStatWordsLabel: "Wörter im Wörterbuch",
    heroStatMeaningsLabel: "Einzelbedeutungen",
    heroCtaMethods: "Methoden und Quellen",
    heroCtaBrowse: "Kategorien links durchblättern →",
    wordOfDayEyebrow: "Wort des Tages",
    wordOfDayOpen: "Im Wörterbuch öffnen →",
    wordOfDayStyleLabel: "Kartenstil",
    wordOfDayStyleGlass: "Glas",
    wordOfDayStyleBold: "Knallig",
  },
  am: {
    searchPlaceholder: "Մուտքագրեք բառը…",
    searchAriaLabel: "Բառի որոնում",
    searchButton: "OK",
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
    heroEyebrow: "ԲԱՌԱՐԱՆ",
    heroHeadlineBold: "Գերմաներեն-հայերեն",
    heroHeadlineLight: "բառարան՝ աշխատանքի և հասարակության մասին",
    heroSubtitle:
      "Այս բառարանը ստեղծվում է իմ մագիստրոսական թեզի շրջանակում՝ համեմատելով, թե ինչպես է «Աշխատանք և հասարակություն» թեմայի բառապաշարը ներկայացված DWDS, PONS և հայերեն բառարաններում՝ լրացնելով այն, ինչ այնտեղ պակասում է։",
    heroStatWordsLabel: "բառ բառարանում",
    heroStatMeaningsLabel: "առանձին իմաստ",
    heroCtaMethods: "Մեթոդներ և աղբյուրներ",
    heroCtaBrowse: "Թերթեք ձախի կատեգորիաները →",
    wordOfDayEyebrow: "Օրվա բառը",
    wordOfDayOpen: "Բացել բառարանում →",
    wordOfDayStyleLabel: "Քարտի տեսք",
    wordOfDayStyleGlass: "Ապակյա",
    wordOfDayStyleBold: "Վառ",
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
