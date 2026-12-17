// Отдельная страница "Методы и источники" (итерация 11, запрос пользователя:
// "хочу, чтобы у сайта были методы и источники на главной странице, а также
// принципы его сборки"). Содержание пересказывает методологию из магистерской
// диссертации автора словаря (ЕГУ, «Лингвистика», 2026, научный руководитель —
// доц. Савоян Гаяне): сравнение DWDS, PONS и армянских словарей по теме
// «Труд и общество» и принципы построения собственного словаря на этой основе.
//
// Тексты на DE/RU/AM лежат в src/lib/methodsContent.tsx (итерация 20: раньше
// страница была только на русском, без выбора языка). Библиографические записи
// остаются на языке оригинала.

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { LangSwitcher } from "@/components/LangSwitcher";
import { useI18n } from "@/lib/i18n";
import { METHODS_CONTENT } from "@/lib/methodsContent";
import { fitWord } from "@/lib/typography";

function Section({
  accent,
  eyebrow,
  title,
  children,
}: {
  accent: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl bg-card p-6 shadow-sm md:p-8">
      <div
        className="text-xs leading-[1.3] font-semibold tracking-wide"
        style={{ color: accent }}
      >
        {eyebrow}
      </div>
      <div className="@container mt-1">
        <h2
          className="leading-[1.2] font-bold tracking-tight"
          style={{ fontSize: fitWord(title, 1.875) }}
        >
          {title}
        </h2>
      </div>
      <div className="mt-4 space-y-3 text-[15px] leading-[1.6] text-foreground/85">{children}</div>
    </section>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-secondary px-4 py-3">
      <div className="text-xl font-bold">{value}</div>
      <div className="text-xs leading-[1.4] text-muted-foreground">{label}</div>
    </div>
  );
}

function BiblioGroup({ title, items }: { title: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="border-b border-border/60 pb-2">
      <CollapsibleTrigger className="flex w-full items-center justify-between gap-2 py-2 text-left text-sm font-medium">
        <span>
          {title} <span className="text-muted-foreground">({items.length})</span>
        </span>
        <ChevronDown className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="space-y-1.5 pb-2 text-sm text-foreground/80">
          {items.map((item, i) => (
            <li key={i} className="pl-3 -indent-3">
              {item}
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

// Леммы групп A–G; названия групп переведены в methodsContent.tsx.
const PROBLEM_LEMMAS = [
  "Arbeit, Stelle, Job, Leistung, Gesellschaft, Betrieb",
  "Gehalt, Steuer",
  "Kurzarbeit, Minijob, Jobcenter, Elternzeit, Betriebsrat, Tarifvertrag, Ehrenamt, Hartz IV",
  "Homeoffice, Fachkräftemangel, Mindestlohn",
  "Kündigung, Kündigungsschutz, Arbeitsvertrag, Antrag, Behörde, Amt",
  "Rente, Prämie, Kur",
  "Gewerkschaft, Integration",
];

const ARMENIAN_SOURCES = [
  "Անդրեասյան Գ. Մ., Գերմաներեն-հայերեն բառարան. 40 000 բառ, Երևան, Երևանի համալսարանի հրատարակչություն, 1976 — nayiri.com",
  "Կոյլաւ Ա., Deutsch-armenisches Wörterbuch, Wien, Mechitaristen-Buchdruckerei, 1889 — nayiri.com",
  "Թորոսյան Լ., Գերմաներեն-հայերեն բառարան, 2018 — nayiri.com",
  "ՀՀ աշխատանքային օրենսգիրք, ընդունվել է 09.11.2004, ՀՕ-124-Ն — arlis.am",
];

const ENGLISH_SOURCES = [
  "Adamska-Sałaciak A. Issues in compiling bilingual dictionaries // The Bloomsbury Handbook of Lexicography. London: Bloomsbury Academic, 2022. P. 193–208.",
  "Akasu K. Methods in dictionary criticism // The Bloomsbury Handbook of Lexicography. 2022. P. 31–42.",
  "Bogaards P. A history of research in lexicography // The Bloomsbury Handbook of Lexicography. 2022. P. 5–16.",
  "de Schryver G.-M. Lexicographers' Dreams in the Electronic-Dictionary Age // International Journal of Lexicography. 2003. 16(2). P. 143–199.",
  "Djahukyan G. Armenian Lexicography // Wörterbücher. Dictionaries. Dictionnaires. Bd. 3. Berlin/New York: De Gruyter, 1991. P. 2367–2371.",
  "Dziemianko A. Paper or Electronic? // International Journal of Lexicography. 2010. 23(3). P. 257–273.",
  "Fuertes-Olivera P.A., Tarp S. Theory and Practice of Specialised Online Dictionaries: Lexicography versus Terminography. Berlin/Boston: De Gruyter, 2014.",
  "Hartmann R.R.K. Interlingual Lexicography: Selected Essays on Translation Equivalence, Contrastive Linguistics and the Bilingual Dictionary. Tübingen: Max Niemeyer, 2007.",
  "Klosa-Kückelhaus A., Michaelis F. The design of internet dictionaries // The Bloomsbury Handbook of Lexicography. 2022. P. 405–422.",
  "Kromann H.-P., Riiber T., Rosbach P. Principles of Bilingual Lexicography // Wörterbücher. Dictionaries. Dictionnaires. Bd. 3. 1991. P. 2711–2728.",
  "Nesi H. Researching users and uses of dictionaries // The Bloomsbury Handbook of Lexicography. 2022. P. 43–56.",
  "Nielsen S. The future of dictionaries, dictionaries of the future // The Bloomsbury Handbook of Lexicography. 2022. P. 389–404.",
  "Pastor V., Alcina A. Researching the use of electronic dictionaries // The Bloomsbury Handbook of Lexicography. 2022. P. 89–130.",
  "Sajous F., Josselin-Leray A. Issues in collaborative and crowdsourced lexicography // The Bloomsbury Handbook of Lexicography. 2022. P. 343–358.",
  "Sviķe S. Mobile apps as language-learning tools: Challenges, problems and solutions of specialised lexicography // AILA Review. 2021. 34(1). P. 19–36.",
  "Wiegand H.E. Equivalence in Bilingual Lexicography: Criticism and Suggestions // Lexikos. 2002. 12. P. 239–255.",
  "Zöfgen E. Bilingual Learner's Dictionaries // Wörterbücher. Dictionaries. Dictionnaires. Bd. 3. 1991. P. 2888–2908.",
  "Zgusta L. Lexicography Then and Now: Selected Essays. Tübingen: Max Niemeyer, 2006.",
];

const RUSSIAN_SOURCES = [
  "Карпов В.И., Добровольский Д.О., Нуриев В.А. К вопросу о типах информации в двуязычном словаре // Вопросы лексикографии. 2019. № 16. С. 38–58.",
];

const GERMAN_SOURCES = [
  "Bielińska M. Methoden der Übersetzungswissenschaft und der zweisprachigen Lexikographie // Lexicographica. 2014. 30. S. 213–246.",
  "Dick M., Freund S., Ohlbrecht H., Unger T. Arbeit, Job, Beruf – Zur Einführung // Arbeit – Job – Beruf. Interdisziplinäre Perspektiven. Wiesbaden: Springer VS, 2022. S. 1–13.",
  "DWDS – Digitales Wörterbuch der deutschen Sprache, hrsg. v. d. Berlin-Brandenburgischen Akademie der Wissenschaften — dwds.de",
  "Froundjian D. Armenisch-deutsches Wörterbuch. München: Oldenbourg, 1952.",
  "Goethe-Institut (Hrsg.) Goethe-Zertifikat A1 / A2 / B1. Wortliste. München: Goethe-Institut, 2016 — goethe.de",
  "Deutsch-Test für Zuwanderer. Wortliste — goethe.de",
  "Glotz-Kastanis J., Tippmann D., Karanassos G., Starosta A. treffend! A1–B2. Wortschatztraining. Athen: Karabatsos.",
  "Hausmann F.J. Typologie der zweisprachigen Spezialwörterbücher // Wörterbücher. Dictionaries. Dictionnaires. Bd. 3. 1991. S. 2877–2881.",
  "Komlosy A. Zwischen Mühe und Verwirklichung. Zum Wandel der Arbeit und des Arbeitsbegriffs vom Mittelalter bis zur Gegenwart // Arbeit – Job – Beruf. Springer VS, 2022. S. 39–62.",
  "Netzverb Wörterbuch — verbformen.de",
  "OWID – Online-Wortschatz-Informationssystem Deutsch, hrsg. v. Leibniz-Institut für Deutsche Sprache — owid.de",
  "Paronyme – Dynamisch im Kontrast, hrsg. v. Leibniz-Institut für Deutsche Sprache — owid.de/parowb",
  "PONS Online-Wörterbuch Deutsch–Russisch — de.pons.com",
  "Walther H. Gesellschaftliche Entwicklung und geschichtliche Entfaltung von Wortschatz und Namenschatz // Onomastica Slavogermanica VII. Berlin: Akademie-Verlag, 1973. S. 11–21.",
  "Werner R. Die Markierungen im zweisprachigen Wörterbuch // Wörterbücher. Dictionaries. Dictionnaires. Bd. 3. 1991. S. 2796–2803.",
];

export function MethodsPage({ onBack }: { onBack: () => void }) {
  const { t, lang } = useI18n();
  const c = METHODS_CONTENT[lang];
  const stats = [lang === "de" ? "3.446" : "3 446", lang === "de" ? "8.668" : "8 668", "95 %", "34 %"];

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="text-left text-sm text-muted-foreground hover:text-foreground"
        >
          {t("backToDictionary")}
        </button>
        <LangSwitcher />
      </div>

      <div className="rounded-3xl bg-card p-6 shadow-sm md:p-12">
        <div className="@container">
          <div className="text-xs leading-[1.3] font-semibold tracking-wide text-primary">
            {c.eyebrow}
          </div>
          <h1
            className="mt-3 leading-[1.1] font-bold tracking-tight"
            style={{ fontSize: fitWord(c.headline.join(" "), 2.8) }}
          >
            {c.headline[0]}
            <br />
            <span className="font-normal text-muted-foreground">{c.headline[1]}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.6] text-foreground/80">{c.intro}</p>
        </div>
      </div>

      <Section accent="var(--accent-translations)" eyebrow={c.why.eyebrow} title={c.why.title}>
        {c.why.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Section>

      <Section
        accent="var(--accent-description)"
        eyebrow={c.comparison.eyebrow}
        title={c.comparison.title}
      >
        <p>{c.comparison.intro}</p>
        <dl className="text-sm">
          {PROBLEM_LEMMAS.map((lemmas, i) => (
            <div
              key={lemmas}
              className="grid grid-cols-[1.5rem_1fr] gap-x-2 border-b border-border/50 py-1.5 sm:grid-cols-[1.5rem_2fr_3fr]"
            >
              <span className="font-semibold text-muted-foreground">{"ABCDEFG"[i]}</span>
              <dt>{c.comparison.problems[i]}</dt>
              <dd lang="de" className="col-start-2 text-foreground/70 italic sm:col-start-3">
                {lemmas}
              </dd>
            </div>
          ))}
        </dl>
        <p>{c.comparison.criteria}</p>
        <p>{c.comparison.result}</p>
      </Section>

      <Section
        accent="var(--accent-examples)"
        eyebrow={c.collection.eyebrow}
        title={c.collection.title}
      >
        <ol className="list-decimal space-y-2 pl-5">
          {c.collection.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        <div className="mt-2 flex flex-wrap gap-3">
          {c.collection.stats.map((label, i) => (
            <StatBlock key={label} value={stats[i]} label={label} />
          ))}
        </div>
      </Section>

      <Section accent="var(--accent-collocations)" eyebrow={c.entry.eyebrow} title={c.entry.title}>
        <p>{c.entry.rule}</p>
        <p>{c.entry.views}</p>
      </Section>

      <Section
        accent="var(--accent-extra)"
        eyebrow={c.equivalents.eyebrow}
        title={c.equivalents.title}
      >
        <p>{c.equivalents.intro}</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          {c.equivalents.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Section>

      <Section
        accent="var(--accent-translations)"
        eyebrow={c.sources.eyebrow}
        title={c.sources.title}
      >
        <p className="text-sm text-muted-foreground">{c.sources.intro}</p>
        <div className="mt-2 space-y-1">
          <BiblioGroup title={c.sources.groups.am} items={ARMENIAN_SOURCES} />
          <BiblioGroup title={c.sources.groups.en} items={ENGLISH_SOURCES} />
          <BiblioGroup title={c.sources.groups.ru} items={RUSSIAN_SOURCES} />
          <BiblioGroup title={c.sources.groups.de} items={GERMAN_SOURCES} />
        </div>
      </Section>

      <div className="rounded-3xl bg-card p-6 text-sm text-muted-foreground shadow-sm md:p-8">
        {c.author}
      </div>
    </div>
  );
}
