// Отдельная страница "Методы и источники" (итерация 11, запрос пользователя:
// "хочу, чтобы у сайта были методы и источники на главной странице, а также
// принципы его сборки"). Содержание пересказывает методологию из магистерской
// диссертации автора словаря (ЕГУ, «Лингвистика», 2026, научный руководитель —
// доц. Савоян Гаяне): сравнение DWDS, PONS и армянских словарей по теме
// «Труд и общество» и принципы построения собственного словаря на этой основе.
//
// Текст страницы сознательно не переведён на DE/AM (в отличие от остального
// интерфейса) — это развёрнутое описание методологии и список литературы,
// где библиографические записи в любом случае остаются на языке оригинала
// (как и переводы страница не нужна для разового чтения). Переведён только
// пункт меню, ведущий сюда (см. i18n.tsx, ключ methodsNavLabel).

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useI18n } from "@/lib/i18n";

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
    <section className="rounded-3xl border border-white/40 bg-card/55 p-6 shadow-lg backdrop-blur-xl md:p-8">
      <div
        className="text-xs font-semibold tracking-[0.2em] uppercase"
        style={{ color: accent }}
      >
        {eyebrow}
      </div>
      <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-brand-yellow px-4 py-3 text-brand-yellow-foreground">
      <div className="text-xl font-bold">{value}</div>
      <div className="text-xs">{label}</div>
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

const PROBLEM_GROUPS: { tag: string; problem: string; lemmas: string } [] = [
  { tag: "A", problem: "Многозначность частотных слов", lemmas: "Arbeit, Stelle, Job, Leistung, Gesellschaft, Betrieb" },
  { tag: "B", problem: "Омонимия с разным родом", lemmas: "Gehalt, Steuer" },
  { tag: "C", problem: "Культурно-специфичные реалии", lemmas: "Kurzarbeit, Minijob, Jobcenter, Elternzeit, Betriebsrat, Tarifvertrag, Ehrenamt, Hartz IV" },
  { tag: "D", problem: "Новая лексика", lemmas: "Homeoffice, Fachkräftemangel, Mindestlohn" },
  { tag: "E", problem: "Юридическая и административная речь", lemmas: "Kündigung, Kündigungsschutz, Arbeitsvertrag, Antrag, Behörde, Amt" },
  { tag: "F", problem: "Потенциальные «ложные друзья»", lemmas: "Rente, Prämie, Kur" },
  { tag: "G", problem: "Базовые понятия общества", lemmas: "Gewerkschaft, Integration" },
];

const DATA_FIELD_ROWS: { type: string; fields: string; func: string }[] = [
  { type: "Лемма; индекс омонимии и полисемии", fields: "лемма, омоним, номер значения", func: "разделение омонимов и значений" },
  {
    type: "Грамматические сведения о лемме",
    fields:
      "часть речи, артикль, род, Gen. Sg., Nom. Pl., наст. и прош. время, Partizip II, вспомогательный глагол, отделяемая приставка, управление, возвратность, компаратив, превосходная степень",
    func: "построение текста и перевод",
  },
  { type: "— (собственное дополнение)", fields: "произношение: IPA, аудио", func: "восприятие и устная продукция" },
  { type: "Определение леммы", fields: "значение (DE)", func: "объяснение значения, разграничение эквивалентов" },
  {
    type: "— (собственное дополнение)",
    fields: "пометы: стилевой регистр, область, сфера применения",
    func: "прагматическая классификация",
  },
  {
    type: "Эквивалент; лексикографические примечания",
    fields: "русский эквивалент, армянский эквивалент, пояснение при отсутствии эквивалента",
    func: "перевод; объяснение при нулевом эквиваленте",
  },
  {
    type: "Коллокации; примеры; перевод примеров",
    fields: "пример (DE), армянский перевод примера, коллокации",
    func: "построение текста",
  },
  { type: "Синонимы и антонимы", fields: "синонимы, антонимы, словообразование", func: "расширение словарного запаса" },
  {
    type: "— (собственное дополнение)",
    fields: "частота и уровень: Zipf, класс частотности, частотный диапазон, CEFR (Goethe), уровень (Netzverb)",
    func: "фильтрация по потребности",
  },
  {
    type: "Источник (там: ссылки на внешние тексты)",
    fields: "источник, дата, статус, источник IPA",
    func: "проверяемость и актуализация",
  },
  {
    type: "Перекрёстные ссылки (частично)",
    fields: "теги, slug, форма для поиска",
    func: "тематическая навигация, интернет-адрес, поиск",
  },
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
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        {t("backToDictionary")}
      </button>

      <div className="rounded-3xl border border-white/40 bg-card/55 p-8 shadow-lg backdrop-blur-xl md:p-12">
        <div className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Методы и источники
        </div>
        <h1 className="mt-3 text-3xl leading-[1.1] font-bold tracking-tight md:text-5xl">
          Как и из чего
          <br />
          <span className="font-normal text-muted-foreground">сделан этот словарь</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80">
          Этот словарь — практическая часть моей магистерской диссертации «Сопоставительный
          анализ лексики по теме «Труд и общество» в онлайн-словарях немецкого, армянского и
          русского языков» (Ереванский государственный университет, кафедра германской
          филологии, магистерская программа «Межкультурная коммуникация (немецкий язык)», научный
          руководитель — доц. Гаяне Савоян, 2026). На этой странице — то же самое, но без
          академического формата: что я сравнивала, что нашла и как это определило принципы
          сборки словаря.
        </p>
      </div>

      <Section accent="var(--accent-translations)" eyebrow="Зачем" title="Почему именно эта тема и эти языки">
        <p>
          «Труд и общество» — это лексика о работе, трудовых отношениях, социальном обеспечении,
          институтах и устройстве общества: от повседневных Arbeit и Job до специфических
          Kurzarbeit, Jobcenter или Hartz IV. Мир труда сейчас быстро меняется (Arbeit 4.0, New
          Work, Homeoffice), и вместе с ним — язык, которым об этом говорят.
        </p>
        <p>
          Немецко-армянская пара была выбрана из-за явного пробела: актуального немецко-армянского
          словаря для этой темы не существует, а два ранее изданных словаря (1889 и 1976 годов)
          физически не могут содержать современную лексику труда — она появилась значительно
          позже. Поэтому армяноязычные пользователи сейчас чаще всего идут через русский язык как
          язык-посредник — а значит, ошибка в немецко-русском словаре по пути удваивается при
          переносе в армянский.
        </p>
      </Section>

      <Section accent="var(--accent-description)" eyebrow="Шаг 1" title="Сравнение трёх словарей на 30 леммах">
        <p>
          Сравнивались три ресурса, которыми реально может пользоваться армяноязычный читатель
          уже сегодня: <strong>DWDS</strong> (одноязычный немецкий — эталон значений),{" "}
          <strong>PONS Deutsch–Russisch</strong> (словарь-посредник) и{" "}
          <strong>немецко-армянский словарь Л. Торосяна (2018)</strong>, доступный на портале
          Nayiri. Методика — по Хартманну (R. R. K. Hartmann): около 30 статей сравниваются по
          одним и тем же критериям. В отличие от Хартманна, 30 лемм выбраны не по алфавиту, а
          целенаправленно — по семи типам лексикографических проблем:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              {PROBLEM_GROUPS.map((g) => (
                <tr key={g.tag} className="border-b border-border/50 align-top">
                  <td className="py-1.5 pr-3 font-semibold text-muted-foreground">{g.tag}</td>
                  <td className="py-1.5 pr-3 whitespace-nowrap">{g.problem}</td>
                  <td className="py-1.5 text-foreground/70 italic">{g.lemmas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Для каждой леммы во всех трёх словарях оценивались шесть параметров: есть ли лемма
          вообще (охват), сколько у неё значений и как они разделены, даны ли грамматические
          формы и отделены ли омонимы, какой тип эквивалента предложен (полный / частичный /
          нулевой), есть ли стилистические и тематические пометы, есть ли примеры и коллокации.
        </p>
        <p className="font-medium">Что нашлось:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            В PONS нет 6 из 30 лемм — <em>Minijob, Jobcenter, Elternzeit, Ehrenamt,
            Fachkräftemangel, Hartz IV</em> — и это ровно культурно-специфичные и новые слова,
            которые армяноязычному читателю как раз незнакомы.
          </li>
          <li>
            DWDS различает значения очень тонко (17 значений у <em>Arbeit</em>), PONS сводит их к
            нескольким переводческим группам (3 у <em>Arbeit</em>) — иногда ценой утраты важных
            нюансов, например у <em>Job</em>.
          </li>
          <li>
            Встречаются вводящие в заблуждение эквиваленты: <em>Kurzarbeit</em> в PONS — это
            «неполный рабочий день», хотя на самом деле это именно сокращение рабочего времени
            из-за экономического спада с частичной компенсацией государством, а «неполный рабочий
            день» — это <em>Teilzeit</em>, другое слово.
          </li>
          <li>
            Для слов без аналога в языке (Nulläquivalenz) лучшее решение — заимствование с
            пояснением, а не вводящий в заблуждение перевод: например,{" "}
            <em>Jobcenter — джобцентр, центр занятости (ФРГ)</em>.
          </li>
        </ul>
      </Section>

      <Section accent="var(--accent-examples)" eyebrow="Шаг 2" title="Как собирался словник — в три этапа">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Сбор примеров из живых текстов.</strong> Основа словника собиралась на
            протяжении всей магистратуры: слова темы выписывались при чтении немецкой прессы (Der
            Spiegel, ZEIT Wissen, Deutsche Welle), на занятиях по немецкому и в немецкоязычных
            публикациях в соцсетях. Это классическая лексикографическая эксцерпция — слова берутся
            из текстов, актуальных именно для будущих пользователей словаря.
          </li>
          <li>
            <strong>Сверка со словниками уровней.</strong> Собранный список сверен со словниками
            Goethe-Institut для уровней A1, A2 и B1, со словником Deutsch-Test für Zuwanderer и с
            учебниками серии <em>treffend!</em> — это закрыло пробелы в базовой лексике
            (<em>Urlaub, Gehalt</em> и т. п.) и дало отметки уровня CEFR.
          </li>
          <li>
            <strong>Проверка и расширение через DWDS.</strong> Весь массив проверен по DWDS: для
            каждого значения взяты определение, грамматика, тематическая помета и частотный
            класс; добавлены тематически смежные производные и сложные слова.
          </li>
        </ol>
        <div className="mt-2 flex flex-wrap gap-3">
          <StatBlock value="3 445" label="лемм (заголовочных слов)" />
          <StatBlock value="8 669" label="отдельных значений" />
          <StatBlock value="86 %" label="значений с немецким примером" />
          <StatBlock value="34 %" label="значений с уровнем A1–B1" />
        </div>
      </Section>

      <Section accent="var(--accent-collocations)" eyebrow="Шаг 3" title="Принцип сборки статьи: одна строка — одно значение">
        <p>
          Структура словаря следует модели, которую Fuertes-Olivera и Tarp (вслед за Nielsen и
          Almind) описывают для специализированных онлайн-словарей: три независимых слоя —
          лексикографическая база данных, пользовательский интерфейс (на котором показывается один
          или несколько словарей) и поисковый механизм, который их связывает, — одна база при этом
          может питать сразу несколько словарей. У этого проекта данные лежат в отдельных полях
          таблицы, а сайт уже сам собирает из них то представление, которое нужно для конкретного
          экрана — карточку слова, превью категории, подсказку.
        </p>
        <p>
          Главный вывод из сравнения словарей (Шаг 1): главная причина путаницы у пользователя — это
          неразличённые значения под одним переводом (как у <em>Job</em> в PONS или у Торосяна,
          где эквиваленты просто перечислены через запятую без пояснений). Поэтому Grundregel базы
          данных — <strong>одна строка таблицы = одно значение</strong>: у каждого значения свой
          номер, свои эквиваленты и свои примеры, что снимает ту самую недискриминированность
          эквивалентов.
        </p>
        <p>
          База данных содержит 45 полей. Таблица ниже сопоставляет их с типами данных из модели
          Accounting Dictionaries (Fuertes-Olivera/Tarp, табл. 9.2); группы без прямого соответствия
          там отмечены как «собственное дополнение»:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/70 text-left align-bottom">
                <th className="py-1.5 pr-3 font-semibold">Тип данных по Fuertes-Olivera/Tarp</th>
                <th className="py-1.5 pr-3 font-semibold">Поля в собственной базе</th>
                <th className="py-1.5 font-semibold">Функция</th>
              </tr>
            </thead>
            <tbody>
              {DATA_FIELD_ROWS.map((r, i) => (
                <tr key={i} className="border-b border-border/50 align-top">
                  <td className="py-1.5 pr-3">{r.type}</td>
                  <td className="py-1.5 pr-3 text-foreground/80">{r.fields}</td>
                  <td className="py-1.5 text-foreground/70 italic">{r.func}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Все основные типы данных модели присутствуют и здесь; дополнительные поля —
          произношение и прагматические пометы, частотность и уровень — добавлены с расчётом на
          целевую аудиторию: произношение и пометы нужны изучающим язык и переводчикам, а по
          частоте и уровню данные можно фильтровать по сложности (это и есть признак хорошего
          онлайн-словаря, см. «Зачем» выше).
        </p>
        <p>
          Отдельный лист данных с <strong>16 580 словоформами</strong> связывает любую форму слова
          с нужной леммой — например, <em>abbauend</em> (Partizip I) → <em>abbauen</em>. Это
          закрывает требование искать не только словарную форму, но и склонённые/спряжённые —
          то, чего не делает ни один из сравнённых армянских словарей, включая Nayiri.
        </p>
      </Section>

      <Section accent="var(--accent-extra)" eyebrow="Шаг 4" title="Как определялись армянские эквиваленты">
        <p>Для пары немецкий–армянский нет ни актуального словаря, ни параллельного корпуса, поэтому каждый эквивалент проходил несколько шагов проверки:</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>отправная точка — немецкое значение по DWDS, отдельно для каждого значения;</li>
          <li>русский эквивалент — по PONS и Netzverb, сверен с немецким значением;</li>
          <li>армянский эквивалент — по немецко-армянским словарям на Nayiri, с проверкой на актуальность;</li>
          <li>для юридических и административных терминов — Трудовой кодекс Республики Армения как источник устоявшейся терминологии;</li>
          <li>если устоявшегося эквивалента нет — даётся описательный эквивалент или пояснение, а не вводящий в заблуждение перевод (это прямая рекомендация A. Adamska-Sałaciak, подтверждённая на материале Kurzarbeit, см. выше).</li>
        </ol>
      </Section>

      <Section accent="var(--accent-translations)" eyebrow="Источники" title="Библиография">
        <p className="text-sm text-muted-foreground">
          Полный список источников из диссертации, по языкам (как в оригинале). Разверните группу,
          чтобы увидеть список.
        </p>
        <div className="mt-2 space-y-1">
          <BiblioGroup title="Армянские источники" items={ARMENIAN_SOURCES} />
          <BiblioGroup title="Источники на английском (теория лексикографии)" items={ENGLISH_SOURCES} />
          <BiblioGroup title="Источники на русском" items={RUSSIAN_SOURCES} />
          <BiblioGroup title="Источники на немецком" items={GERMAN_SOURCES} />
        </div>
      </Section>

      <div className="rounded-3xl border border-white/40 bg-card/55 p-6 text-sm text-muted-foreground shadow-lg backdrop-blur-xl md:p-8">
        Автор словаря — Саргсян Виктория. Ереванский государственный университет, факультет
        европейских языков и коммуникации, кафедра германской филологии, 2026.
      </div>
    </div>
  );
}
