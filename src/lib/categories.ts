// Категории (колонка "Tags" исходной таблицы, уже разбита на атомарные тэги
// в scripts/build-data.ts) для браузинга по темам в сайдбаре — раздел
// «Категории слева», ITERATIONS.md, итерация 4.

import type { UiLang } from "@/lib/i18n";
import { glueOrphans } from "@/lib/typography";
import type { WordEntry } from "@/types";

export interface Category {
  tag: string;
  count: number; // число уникальных лемм с этим тэгом
  lemmas: string[]; // отсортированы, без дублей (омонимы/разные значения — одна лемма)
}

// Тэг (колонка Tags) хранится в данных всегда на русском — это канонический
// ключ для фильтрации. Но интерфейс теперь трёхъязычный (итерация 10, пункт 2
// в запросе пользователя: "категории написаны только на русском"), поэтому
// для отображения переводим по этому фиксированному словарю из 14 тэгов.
const CATEGORY_LABELS: Record<string, Record<UiLang, string>> = {
  "труд": { ru: "труд", de: "Arbeit", am: "Աշխատանք" },
  "право": { ru: "право", de: "Recht", am: "Իրավունք" },
  "общество": { ru: "общество", de: "Gesellschaft", am: "Հասարակություն" },
  "экономика": { ru: "экономика", de: "Wirtschaft", am: "Տնտեսություն" },
  "управление": { ru: "управление", de: "Verwaltung", am: "Կառավարում" },
  "политика": { ru: "политика", de: "Politik", am: "Քաղաքականություն" },
  "образование": { ru: "образование", de: "Bildung", am: "Կրթություն" },
  "соцобеспечение": {
    ru: "соцобеспечение",
    de: "Sozialversicherung",
    am: "Սոցիալական ապահովություն",
  },
  "оплата": { ru: "оплата", de: "Entlohnung", am: "Վարձատրություն" },
  "охрана труда": { ru: "охрана труда", de: "Arbeitsschutz", am: "Աշխատանքի պաշտպանություն" },
  "профсоюзы": { ru: "профсоюзы", de: "Gewerkschaften", am: "Արհմիություններ" },
  "цифровизация": { ru: "цифровизация", de: "Digitalisierung", am: "Թվայնացում" },
  "гендер": { ru: "гендер", de: "Gender", am: "Գենդեր" },
  "миграция": { ru: "миграция", de: "Migration", am: "Միգրացիա" },
};

// Короткое описание категории для карточек на главной (итерация 13 — полный
// редизайн по референсам пользователя digitXall: сетка карточек-услуг вместо
// простого списка тэгов в сайдбаре).
const CATEGORY_DESCRIPTIONS: Record<string, Record<UiLang, string>> = {
  "труд": {
    ru: "Работа, занятость, трудовые отношения — основа словаря: от Job и Arbeit до Kurzarbeit.",
    de: "Arbeit, Beschäftigung, Arbeitsverhältnisse — von Job bis Kurzarbeit.",
    am: "Աշխատանք, զբաղվածություն, աշխատանքային հարաբերություններ։",
  },
  "право": {
    ru: "Трудовое и социальное право: договоры, увольнения, права работника и работодателя.",
    de: "Arbeits- und Sozialrecht: Verträge, Kündigung, Rechte von Arbeitnehmer und Arbeitgeber.",
    am: "Աշխատանքային և սոցիալական իրավունք՝ պայմանագրեր, աշխատողի իրավունքներ։",
  },
  "общество": {
    ru: "Институты и структура общества: от семьи до профсоюзов и гражданских инициатив.",
    de: "Gesellschaftliche Institutionen: von der Familie bis zur Gewerkschaft.",
    am: "Հասարակական կառույցներ՝ ընտանիքից մինչև արհմիություն։",
  },
  "экономика": {
    ru: "Рынок труда, зарплаты, предприятия — экономическая лексика вокруг темы труда.",
    de: "Arbeitsmarkt, Löhne, Unternehmen — Wirtschaftswortschatz rund um Arbeit.",
    am: "Աշխատաշուկա, աշխատավարձ, ձեռնարկություններ։",
  },
  "управление": {
    ru: "Менеджмент, руководство, организация процессов на предприятии и в учреждении.",
    de: "Management, Führung, Organisation von Prozessen im Betrieb.",
    am: "Կառավարում և գործընթացների կազմակերպում ձեռնարկությունում։",
  },
  "политика": {
    ru: "Трудовая и социальная политика: законы, реформы, государственное регулирование.",
    de: "Arbeits- und Sozialpolitik: Gesetze, Reformen, staatliche Regulierung.",
    am: "Աշխատանքային և սոցիալական քաղաքականություն, օրենքներ։",
  },
  "образование": {
    ru: "Профессиональное образование, переподготовка, квалификация — путь к работе.",
    de: "Berufsausbildung, Weiterbildung, Qualifikation — der Weg zur Arbeit.",
    am: "Մասնագիտական կրթություն և որակավորում՝ ճանապարհ դեպի աշխատանք։",
  },
  "соцобеспечение": {
    ru: "Пенсии, пособия, страхование — то, что поддерживает человека вне работы.",
    de: "Renten, Leistungen, Versicherung — Unterstützung außerhalb der Arbeit.",
    am: "Թոշակ, նպաստ, ապահովագրություն։",
  },
  "оплата": {
    ru: "Зарплата, премии, налоги на оплату труда — всё о деньгах за работу.",
    de: "Gehalt, Prämien, Lohnsteuer — alles rund ums Geld für Arbeit.",
    am: "Աշխատավարձ, հավելավճարներ, հարկեր։",
  },
  "охрана труда": {
    ru: "Безопасность на рабочем месте, охрана здоровья и условия труда.",
    de: "Sicherheit am Arbeitsplatz, Gesundheitsschutz, Arbeitsbedingungen.",
    am: "Անվտանգություն և առողջության պաշտպանություն աշխատավայրում։",
  },
  "профсоюзы": {
    ru: "Коллективные переговоры, представительство интересов работников, забастовки.",
    de: "Tarifverhandlungen, Interessenvertretung, Streik.",
    am: "Կոլեկտիվ բանակցություններ և աշխատողների շահերի պաշտպանություն։",
  },
  "цифровизация": {
    ru: "Homeoffice, цифровые инструменты и новые форматы труда в цифровую эпоху.",
    de: "Homeoffice, digitale Werkzeuge, neue Arbeitsformen.",
    am: "Հեռավար աշխատանք և թվային գործիքներ։",
  },
  "гендер": {
    ru: "Гендерное равенство на рынке труда: язык, который это равенство называет.",
    de: "Gleichstellung am Arbeitsmarkt: der Wortschatz, der sie beschreibt.",
    am: "Գենդերային հավասարություն աշխատաշուկայում։",
  },
  "миграция": {
    ru: "Трудовая миграция, интеграция, статус иностранного работника.",
    de: "Arbeitsmigration, Integration, Status ausländischer Arbeitnehmer.",
    am: "Աշխատանքային միգրացիա և օտարերկրյա աշխատողների կարգավիճակ։",
  },
};

export function categoryLabel(tag: string, lang: UiLang): string {
  return CATEGORY_LABELS[tag]?.[lang] ?? tag;
}

export function categoryDescription(tag: string, lang: UiLang): string {
  const text = CATEGORY_DESCRIPTIONS[tag]?.[lang] ?? "";
  return glueOrphans(text);
}

export function collectCategories(entries: WordEntry[]): Category[] {
  const map = new Map<string, Set<string>>();
  for (const entry of entries) {
    for (const tag of entry.tags ?? []) {
      const set = map.get(tag);
      if (set) set.add(entry.lemma);
      else map.set(tag, new Set([entry.lemma]));
    }
  }
  return Array.from(map.entries())
    .map(([tag, lemmas]) => ({ tag, count: lemmas.size, lemmas: Array.from(lemmas).sort() }))
    .sort((a, b) => b.count - a.count);
}
