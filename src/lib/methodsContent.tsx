// Тексты страницы «Методы и источники» на трёх языках интерфейса (итерация 20;
// до этого страница была только на русском). Библиография не переводится:
// записи остаются на языке оригинала — см. MethodsPage.tsx.

import type { ReactNode } from "react";

import type { UiLang } from "@/lib/i18n";

interface SectionText {
  eyebrow: string;
  title: string;
}

export interface MethodsContent {
  eyebrow: string;
  headline: [string, string];
  intro: string;
  why: SectionText & { paragraphs: string[] };
  comparison: SectionText & {
    intro: ReactNode;
    problems: string[]; // в порядке групп A–G
    criteria: string;
    result: string;
  };
  collection: SectionText & { steps: ReactNode[]; stats: [string, string, string, string] };
  entry: SectionText & { rule: ReactNode; views: string };
  equivalents: SectionText & { intro: string; steps: string[] };
  sources: SectionText & {
    intro: string;
    groups: { am: string; en: string; ru: string; de: string };
  };
  author: string;
}

export const METHODS_CONTENT: Record<UiLang, MethodsContent> = {
  ru: {
    eyebrow: "Методы и источники",
    headline: ["Как и из чего", "сделан этот словарь"],
    intro:
      "Этот словарь — практическая часть моей магистерской диссертации «Сопоставительный анализ лексики по теме «Труд и общество» в онлайн-словарях немецкого, армянского и русского языков» (Ереванский государственный университет, магистерская программа «Межкультурная коммуникация (немецкий язык)», научный руководитель — доц. Гаяне Савоян, 2027). На этой странице — то же самое, но без академического формата: что я сравнивала, что нашла и как это определило принципы сборки словаря.",
    why: {
      eyebrow: "Зачем",
      title: "Почему именно эта тема и эти языки",
      paragraphs: [
        "«Труд и общество» — это лексика о работе, трудовых отношениях, социальном обеспечении, институтах и устройстве общества: от повседневных Arbeit и Job до специфических Kurzarbeit, Jobcenter или Hartz IV. Мир труда сейчас быстро меняется (Arbeit 4.0, New Work, Homeoffice), и вместе с ним — язык, которым об этом говорят.",
        "Немецко-армянская пара была выбрана из-за явного пробела: актуального немецко-армянского словаря для этой темы не существует, а два ранее изданных словаря (1889 и 1976 годов) физически не могут содержать современную лексику труда — она появилась значительно позже. Поэтому армяноязычные пользователи сейчас чаще всего идут через русский язык как язык-посредник — а значит, ошибка в немецко-русском словаре по пути удваивается при переносе в армянский.",
      ],
    },
    comparison: {
      eyebrow: "Шаг 1",
      title: "Сравнение трёх словарей на 30 леммах",
      intro: (
        <>
          Сравнивались три ресурса, которыми реально может пользоваться армяноязычный читатель уже
          сегодня: <strong>DWDS</strong> (одноязычный немецкий — эталон значений),{" "}
          <strong>PONS Deutsch–Russisch</strong> (словарь-посредник) и{" "}
          <strong>немецко-армянский словарь Л. Торосяна (2018)</strong>, доступный на портале
          Nayiri. Методика — по Хартманну (R. R. K. Hartmann): около 30 статей сравниваются по одним
          и тем же критериям. В отличие от Хартманна, 30 лемм выбраны не по алфавиту, а
          целенаправленно — по семи типам лексикографических проблем:
        </>
      ),
      problems: [
        "Многозначность частотных слов",
        "Омонимия с разным родом",
        "Культурно-специфичные реалии",
        "Новая лексика",
        "Юридическая и административная речь",
        "Потенциальные «ложные друзья»",
        "Базовые понятия общества",
      ],
      criteria:
        "Для каждой леммы во всех трёх словарях оценивались шесть параметров: есть ли лемма вообще (охват), сколько у неё значений и как они разделены, даны ли грамматические формы и отделены ли омонимы, какой тип эквивалента предложен (полный / частичный / нулевой), есть ли стилистические и тематические пометы, есть ли примеры и коллокации.",
      result:
        "Сравнение показало: тематического немецко-армянского словаря по труду и обществу практически не существует. Словарь Л. Торосяна (2018) — заслуженно основной современный немецко-армянский словарь общего назначения, им действительно пользуются; но он общего назначения и по формату даёт эквиваленты без разделения значений и примеров, а PONS как посредник неизбежно теряет часть нюансов при переводе через третий язык. Это и определило саму задачу: не ещё один словарь общего назначения, а тематический, с разделением значений, примерами и отметкой уровня сложности для каждого слова.",
    },
    collection: {
      eyebrow: "Шаг 2",
      title: "Как собирался словник — в три этапа",
      steps: [
        <>
          <strong>Сбор примеров из живых текстов.</strong> Основа словника собиралась на протяжении
          всей магистратуры: слова темы выписывались при чтении немецкой прессы (Der Spiegel, ZEIT
          Wissen, Deutsche Welle), на занятиях по немецкому и в немецкоязычных публикациях в
          соцсетях. Я применяла классическую лексикографическую эксцерпцию.
        </>,
        <>
          <strong>Сверка со словниками уровней.</strong> Собранный список сверен со словниками
          Goethe-Institut для уровней A1, A2 и B1, со словником Deutsch-Test für Zuwanderer и с
          учебниками серии <em>treffend!</em> — это закрыло пробелы в базовой лексике (
          <em>Urlaub, Gehalt</em> и т. п.) и дало отметки уровня CEFR; там, где уровня по
          Goethe-Institut нет, запасным источником взят словарь Netzverb.
        </>,
        <>
          <strong>Проверка и расширение через DWDS.</strong> Весь массив проверен по DWDS: для
          каждого значения взяты определение, грамматика, тематическая помета и частотный класс;
          добавлены тематически смежные производные и сложные слова.
        </>,
      ],
      stats: [
        "лемм (заголовочных слов)",
        "отдельных значений",
        "значений с примером-предложением или коллокацией",
        "значений с уровнем A1–B1",
      ],
    },
    entry: {
      eyebrow: "Шаг 3",
      title: "Принцип сборки статьи: одна строка — одно значение",
      rule: (
        <>
          Главный вывод из сравнения словарей (Шаг 1) — путаница у пользователя чаще всего возникает
          из-за неразличённых значений под одним переводом (как у <em>Job</em> в PONS). Поэтому в
          основе словаря простое правило: <strong>одна строка данных = одно значение</strong>. У
          каждого значения свой порядковый номер, грамматические пометы, краткое немецкое
          толкование, армянский и русский эквиваленты, пример и коллокации (если есть) и уровень по
          CEFR.
        </>
      ),
      views:
        "Данные и интерфейс разделены: одни и те же записи сайт сам собирает в разные представления — карточку слова, превью категории, подсказку в поиске.",
    },
    equivalents: {
      eyebrow: "Шаг 4",
      title: "Как определялись армянские эквиваленты",
      intro:
        "Для пары немецкий–армянский нет ни актуального словаря, ни параллельного корпуса, поэтому каждый эквивалент проходил несколько шагов проверки:",
      steps: [
        "отправная точка — немецкое значение по DWDS, отдельно для каждого значения;",
        "русский эквивалент — по PONS и Netzverb, сверен с немецким значением;",
        "армянский эквивалент — по немецко-армянским словарям на Nayiri, с проверкой на актуальность;",
        "для юридических и административных терминов — Трудовой кодекс Республики Армения как источник устоявшейся терминологии;",
        "если устоявшегося эквивалента нет — даётся описательный эквивалент или пояснение, а не вводящий в заблуждение перевод.",
      ],
    },
    sources: {
      eyebrow: "Источники",
      title: "Библиография",
      intro:
        "Полный список источников из диссертации, по языкам (как в оригинале). Разверните группу, чтобы увидеть список.",
      groups: {
        am: "Армянские источники",
        en: "Источники на английском (теория лексикографии)",
        ru: "Источники на русском",
        de: "Источники на немецком",
      },
    },
    author:
      "Автор словаря — Саргсян Виктория. Ереванский государственный университет, факультет европейских языков и коммуникации, межкультурная коммуникация (немецкий), 2027.",
  },

  de: {
    eyebrow: "Methoden und Quellen",
    headline: ["Wie und woraus", "dieses Wörterbuch entstanden ist"],
    intro:
      "Dieses Wörterbuch ist der praktische Teil meiner Masterarbeit „Kontrastive Analyse des Wortschatzes ‚Arbeit und Gesellschaft‘ in Online-Wörterbüchern des Deutschen, Armenischen und Russischen“ (Staatliche Universität Jerewan, Masterstudiengang Interkulturelle Kommunikation (Deutsch), wissenschaftliche Betreuerin: Doz. Gayane Savoyan, 2027). Diese Seite fasst die Arbeit ohne akademisches Format zusammen: was ich verglichen habe, was dabei herauskam und wie daraus die Prinzipien des Wörterbuchs entstanden sind.",
    why: {
      eyebrow: "Warum",
      title: "Warum dieses Thema und diese Sprachen",
      paragraphs: [
        "„Arbeit und Gesellschaft“ umfasst den Wortschatz rund um Beruf, Arbeitsverhältnisse, soziale Sicherung, Institutionen und den Aufbau der Gesellschaft: von alltäglichen Wörtern wie Arbeit und Job bis zu spezifischen Begriffen wie Kurzarbeit, Jobcenter oder Hartz IV. Die Arbeitswelt verändert sich schnell (Arbeit 4.0, New Work, Homeoffice), und mit ihr die Sprache, in der wir darüber sprechen.",
        "Das Sprachenpaar Deutsch–Armenisch habe ich wegen einer deutlichen Lücke gewählt: Für dieses Thema gibt es kein aktuelles deutsch-armenisches Wörterbuch, und zwei ältere Wörterbücher (1889 und 1976) können den modernen Wortschatz der Arbeitswelt gar nicht enthalten, weil er erst viel später entstanden ist. Armenischsprachige Nutzerinnen und Nutzer gehen deshalb meist den Umweg über das Russische als Mittlersprache. Ein Fehler im deutsch-russischen Wörterbuch wirkt sich dann bei der Übertragung ins Armenische doppelt aus.",
      ],
    },
    comparison: {
      eyebrow: "Schritt 1",
      title: "Vergleich von drei Wörterbüchern anhand von 30 Lemmata",
      intro: (
        <>
          Verglichen wurden drei Ressourcen, die armenischsprachigen Nutzerinnen und Nutzern heute
          tatsächlich zur Verfügung stehen: das <strong>DWDS</strong> (einsprachig deutsch, Maßstab
          für die Bedeutungen), <strong>PONS Deutsch–Russisch</strong> (Wörterbuch der
          Mittlersprache) und das{" "}
          <strong>deutsch-armenische Wörterbuch von L. Torosyan (2018)</strong>, zugänglich über das
          Portal Nayiri. Die Methode folgt R. R. K. Hartmann: Rund 30 Artikel werden nach denselben
          Kriterien verglichen. Anders als bei Hartmann sind die 30 Lemmata nicht alphabetisch
          ausgewählt, sondern gezielt nach sieben Typen lexikografischer Probleme:
        </>
      ),
      problems: [
        "Polysemie häufiger Wörter",
        "Homonymie mit unterschiedlichem Genus",
        "Kulturspezifische Begriffe",
        "Neuere Lexik",
        "Rechts- und Verwaltungssprache",
        "Mögliche falsche Freunde",
        "Gesellschaftliche Grundbegriffe",
      ],
      criteria:
        "Für jedes Lemma wurden in allen drei Wörterbüchern sechs Kriterien geprüft: Ist das Lemma überhaupt verzeichnet (Abdeckung)? Wie viele Bedeutungen werden unterschieden und wie sind sie getrennt? Sind grammatische Formen angegeben und Homonyme getrennt? Welcher Äquivalenztyp liegt vor (voll, partiell, null)? Gibt es stilistische und thematische Markierungen? Gibt es Beispiele und Kollokationen?",
      result:
        "Das Ergebnis: Ein thematisches deutsch-armenisches Wörterbuch zu Arbeit und Gesellschaft gibt es praktisch nicht. Das Wörterbuch von L. Torosyan (2018) ist zu Recht das wichtigste moderne deutsch-armenische Wörterbuch und wird tatsächlich benutzt. Es ist aber ein allgemeines Wörterbuch und gibt Äquivalente ohne Trennung der Bedeutungen und ohne Beispiele an. Bei PONS gehen auf dem Weg über die dritte Sprache zwangsläufig Nuancen verloren. Daraus ergab sich die Aufgabe: kein weiteres allgemeines Wörterbuch, sondern ein thematisches, mit getrennten Bedeutungen, Beispielen und einer Niveauangabe für jedes Wort.",
    },
    collection: {
      eyebrow: "Schritt 2",
      title: "Wie die Lemmaliste entstand: in drei Etappen",
      steps: [
        <>
          <strong>Belege aus authentischen Texten sammeln.</strong> Der Grundstock der Lemmaliste
          entstand während des gesamten Masterstudiums: Ich habe Wörter zum Thema beim Lesen der
          deutschen Presse (Der Spiegel, ZEIT Wissen, Deutsche Welle), im Deutschunterricht und in
          deutschsprachigen Beiträgen in sozialen Netzwerken notiert. Das ist die klassische
          lexikografische Exzerption.
        </>,
        <>
          <strong>Abgleich mit Wortlisten nach Niveau.</strong> Die Liste wurde mit den Wortlisten
          des Goethe-Instituts für A1, A2 und B1, mit der Wortliste des Deutsch-Tests für Zuwanderer
          und mit den Lehrbüchern der Reihe <em>treffend!</em> abgeglichen. So wurden Lücken im
          Grundwortschatz geschlossen (<em>Urlaub, Gehalt</em> usw.) und die GER-Niveaus ergänzt. Wo
          das Goethe-Institut kein Niveau angibt, dient das Netzverb Wörterbuch als Ersatzquelle.
        </>,
        <>
          <strong>Prüfung und Erweiterung mit dem DWDS.</strong> Der gesamte Bestand wurde am DWDS
          geprüft: Für jede Bedeutung wurden Definition, Grammatik, thematische Markierung und
          Häufigkeitsklasse übernommen; thematisch verwandte Ableitungen und Komposita kamen hinzu.
        </>,
      ],
      stats: [
        "Lemmata (Stichwörter)",
        "einzelne Bedeutungen",
        "der Bedeutungen mit Beispielsatz oder Kollokation",
        "der Bedeutungen mit Niveau A1–B1",
      ],
    },
    entry: {
      eyebrow: "Schritt 3",
      title: "Das Prinzip des Artikels: eine Zeile, eine Bedeutung",
      rule: (
        <>
          Die wichtigste Erkenntnis aus dem Vergleich (Schritt 1): Verwirrung entsteht meist dann,
          wenn mehrere Bedeutungen ungetrennt unter einer Übersetzung stehen (wie bei <em>Job</em> in
          PONS). Deshalb gilt im Wörterbuch eine einfache Regel:{" "}
          <strong>eine Datenzeile = eine Bedeutung</strong>. Jede Bedeutung hat eine eigene Nummer,
          grammatische Angaben, eine kurze deutsche Erklärung, ein armenisches und ein russisches
          Äquivalent, Beispiel und Kollokationen (falls vorhanden) und das GER-Niveau.
        </>
      ),
      views:
        "Daten und Oberfläche sind getrennt: Aus denselben Einträgen erzeugt die Website verschiedene Ansichten, etwa die Wortkarte, die Vorschau in einer Kategorie und die Suchvorschläge.",
    },
    equivalents: {
      eyebrow: "Schritt 4",
      title: "Wie die armenischen Äquivalente bestimmt wurden",
      intro:
        "Für das Sprachenpaar Deutsch–Armenisch gibt es weder ein aktuelles Wörterbuch noch ein Parallelkorpus. Deshalb wurde jedes Äquivalent in mehreren Schritten geprüft:",
      steps: [
        "Ausgangspunkt ist die deutsche Bedeutung nach dem DWDS, für jede Bedeutung einzeln;",
        "das russische Äquivalent stammt aus PONS und Netzverb und wurde mit der deutschen Bedeutung abgeglichen;",
        "das armenische Äquivalent stammt aus den deutsch-armenischen Wörterbüchern auf Nayiri und wurde auf Aktualität geprüft;",
        "bei Rechts- und Verwaltungstermini dient das Arbeitsgesetzbuch der Republik Armenien als Quelle der etablierten Terminologie;",
        "gibt es kein etabliertes Äquivalent, steht eine Umschreibung oder Erklärung statt einer irreführenden Übersetzung.",
      ],
    },
    sources: {
      eyebrow: "Quellen",
      title: "Bibliografie",
      intro:
        "Vollständiges Quellenverzeichnis der Masterarbeit, nach Sprachen geordnet (im Original). Öffnen Sie eine Gruppe, um die Liste zu sehen.",
      groups: {
        am: "Armenische Quellen",
        en: "Englischsprachige Quellen (Theorie der Lexikografie)",
        ru: "Russischsprachige Quellen",
        de: "Deutschsprachige Quellen",
      },
    },
    author:
      "Autorin des Wörterbuchs: Viktorya Sargsyan. Staatliche Universität Jerewan, Fakultät für Europäische Sprachen und Kommunikation, Interkulturelle Kommunikation (Deutsch), 2027.",
  },

  am: {
    eyebrow: "Մեթոդներ և աղբյուրներ",
    headline: ["Ինչպես և ինչից", "է ստեղծվել այս բառարանը"],
    intro:
      "Այս բառարանը իմ մագիստրոսական թեզի գործնական մասն է։ Թեզի թեման է՝ «Աշխատանք և հասարակություն» թեմայի բառապաշարի համեմատական վերլուծությունը գերմաներենի, հայերենի և ռուսերենի առցանց բառարաններում (Երևանի պետական համալսարան, «Միջմշակութային հաղորդակցություն (գերմաներեն)» մագիստրոսական ծրագիր, գիտական ղեկավար՝ դոց. Գայանե Սավոյան, 2027)։ Այս էջում նույնը ներկայացված է առանց ակադեմիական ձևաչափի՝ ինչ եմ համեմատել, ինչ եմ պարզել և ինչպես են դրանից ձևավորվել բառարանի կազմման սկզբունքները։",
    why: {
      eyebrow: "Ինչու",
      title: "Ինչու հենց այս թեման և այս լեզուները",
      paragraphs: [
        "«Աշխատանք և հասարակություն» թեման ընդգրկում է աշխատանքի, աշխատանքային հարաբերությունների, սոցիալական ապահովության, հաստատությունների և հասարակության կառուցվածքի բառապաշարը՝ առօրյա Arbeit և Job բառերից մինչև յուրահատուկ Kurzarbeit, Jobcenter կամ Hartz IV հասկացությունները։ Աշխատանքի աշխարհն այսօր արագ փոխվում է (Arbeit 4.0, New Work, Homeoffice), և դրա հետ մեկտեղ փոխվում է նաև լեզուն, որով խոսում ենք դրա մասին։",
        "Գերմաներեն-հայերեն լեզվազույգն ընտրել եմ ակնհայտ բացի պատճառով. այս թեմայով արդիական գերմաներեն-հայերեն բառարան գոյություն չունի, իսկ ավելի վաղ հրատարակված երկու բառարանները (1889 և 1976 թթ.) չեն կարող պարունակել աշխատանքի ժամանակակից բառապաշարը, քանի որ այն շատ ավելի ուշ է առաջացել։ Այդ պատճառով հայախոս օգտատերերն այսօր առավել հաճախ դիմում են ռուսերենին՝ որպես միջնորդ լեզվի։ Իսկ դա նշանակում է, որ գերմաներեն-ռուսերեն բառարանի սխալը հայերեն փոխանցելիս կրկնապատկվում է։",
      ],
    },
    comparison: {
      eyebrow: "Քայլ 1",
      title: "Երեք բառարանների համեմատություն 30 բառահոդվածի հիման վրա",
      intro: (
        <>
          Համեմատվել են երեք ռեսուրսներ, որոնցից հայախոս օգտատերն իրոք կարող է օգտվել արդեն այսօր՝{" "}
          <strong>DWDS</strong> (գերմաներենի միալեզու բառարան, իմաստների չափանիշ),{" "}
          <strong>PONS Deutsch–Russisch</strong> (միջնորդ լեզվի բառարան) և{" "}
          <strong>Լ. Թորոսյանի գերմաներեն-հայերեն բառարանը (2018)</strong>, որը հասանելի է Nayiri
          կայքում։ Մեթոդը հիմնված է Հարթմանի (R. R. K. Hartmann) մոտեցման վրա՝ շուրջ 30 հոդված
          համեմատվում է միևնույն չափանիշներով։ Ի տարբերություն Հարթմանի՝ 30 բառերն ընտրված են ոչ թե
          այբբենական կարգով, այլ նպատակային՝ ըստ բառարանագրական խնդիրների յոթ տեսակի.
        </>
      ),
      problems: [
        "Հաճախադեպ բառերի բազմիմաստություն",
        "Տարբեր սեռ ունեցող համանուններ",
        "Մշակութային առանձնահատուկ հասկացություններ",
        "Նոր բառապաշար",
        "Իրավական և վարչական լեզու",
        "Հնարավոր «կեղծ բարեկամներ»",
        "Հասարակության հիմնական հասկացություններ",
      ],
      criteria:
        "Յուրաքանչյուր բառի համար երեք բառարաններում էլ գնահատվել է վեց չափանիշ՝ կա՞ արդյոք բառը (ընդգրկում), քանի՞ իմաստ ունի և ինչպե՞ս են դրանք տարանջատված, տրվա՞ծ են արդյոք քերականական ձևերը և առանձնացվա՞ծ են համանունները, ի՞նչ տեսակի համարժեք է առաջարկվում (լրիվ, մասնակի, զրոյական), կա՞ն ոճական և թեմատիկ նշումներ, կա՞ն օրինակներ և բառակապակցություններ։",
      result:
        "Համեմատությունը ցույց տվեց, որ աշխատանքի և հասարակության թեմայով գերմաներեն-հայերեն բառարան գործնականում գոյություն չունի։ Լ. Թորոսյանի բառարանը (2018) արժանիորեն համարվում է ժամանակակից հիմնական գերմաներեն-հայերեն բառարանը, և այն իսկապես օգտագործվում է։ Սակայն այն ընդհանուր բնույթի է և համարժեքները տալիս է առանց իմաստների տարանջատման ու առանց օրինակների, իսկ PONS-ի դեպքում երրորդ լեզվի միջոցով թարգմանելիս անխուսափելիորեն կորչում են նրբերանգներ։ Հենց սա էլ որոշեց խնդիրը՝ ստեղծել ոչ թե ևս մեկ ընդհանուր բառարան, այլ թեմատիկ բառարան՝ տարանջատված իմաստներով, օրինակներով և յուրաքանչյուր բառի մակարդակի նշումով։",
    },
    collection: {
      eyebrow: "Քայլ 2",
      title: "Ինչպես է կազմվել բառացանկը՝ երեք փուլով",
      steps: [
        <>
          <strong>Օրինակների հավաքում կենդանի տեքստերից։</strong> Բառացանկի հիմքը ձևավորվել է
          մագիստրատուրայի ողջ ընթացքում. թեմայի բառերը դուրս եմ գրել գերմանական մամուլ կարդալիս (Der
          Spiegel, ZEIT Wissen, Deutsche Welle), գերմաներենի դասերին և սոցիալական ցանցերի
          գերմանալեզու հրապարակումներից։ Կիրառել եմ դասական բառարանագրական քաղվածքի մեթոդը։
        </>,
        <>
          <strong>Համեմատում մակարդակների բառացանկերի հետ։</strong> Հավաքված ցանկը համեմատվել է
          Goethe-Institut-ի A1, A2 և B1 մակարդակների բառացանկերի, Deutsch-Test für Zuwanderer-ի
          բառացանկի և <em>treffend!</em> շարքի դասագրքերի հետ։ Դա լրացրեց հիմնական բառապաշարի բացերը
          (<em>Urlaub, Gehalt</em> և այլն) և տվեց CEFR մակարդակների նշումները։ Այնտեղ, որտեղ
          Goethe-Institut-ը մակարդակ չի նշում, որպես պահեստային աղբյուր օգտագործվել է Netzverb
          բառարանը։
        </>,
        <>
          <strong>Ստուգում և ընդլայնում DWDS-ի միջոցով։</strong> Ամբողջ նյութը ստուգվել է DWDS-ով.
          յուրաքանչյուր իմաստի համար վերցվել են սահմանումը, քերականությունը, թեմատիկ նշումը և
          հաճախականության դասը։ Ավելացվել են թեմատիկորեն մոտ ածանցավոր և բարդ բառեր։
        </>,
      ],
      stats: [
        "գլխաբառ",
        "առանձին իմաստ",
        "իմաստներ՝ օրինակ նախադասությամբ կամ բառակապակցությամբ",
        "իմաստներ՝ A1–B1 մակարդակով",
      ],
    },
    entry: {
      eyebrow: "Քայլ 3",
      title: "Հոդվածի կազմման սկզբունքը՝ մեկ տող՝ մեկ իմաստ",
      rule: (
        <>
          Բառարանների համեմատության (Քայլ 1) գլխավոր եզրակացությունն այն է, որ շփոթությունն առավել
          հաճախ առաջանում է, երբ մի քանի իմաստ առանց տարանջատման տրվում է մեկ թարգմանության տակ
          (ինչպես <em>Job</em> բառը PONS-ում)։ Ուստի բառարանի հիմքում պարզ կանոն է՝{" "}
          <strong>տվյալների մեկ տող = մեկ իմաստ</strong>։ Յուրաքանչյուր իմաստ ունի իր համարը,
          քերականական նշումները, գերմաներեն կարճ բացատրությունը, հայերեն և ռուսերեն համարժեքները,
          օրինակ և բառակապակցություններ (եթե կան) և CEFR մակարդակը։
        </>
      ),
      views:
        "Տվյալները և ինտերֆեյսն առանձնացված են. նույն գրառումներից կայքն ինքն է կազմում տարբեր ներկայացումներ՝ բառի քարտը, կատեգորիայի նախադիտումը, որոնման հուշումը։",
    },
    equivalents: {
      eyebrow: "Քայլ 4",
      title: "Ինչպես են որոշվել հայերեն համարժեքները",
      intro:
        "Գերմաներեն-հայերեն լեզվազույգի համար չկա ո՛չ արդիական բառարան, ո՛չ զուգահեռ կորպուս, ուստի յուրաքանչյուր համարժեք անցել է ստուգման մի քանի քայլ.",
      steps: [
        "ելակետը գերմաներեն իմաստն է ըստ DWDS-ի՝ յուրաքանչյուր իմաստի համար առանձին,",
        "ռուսերեն համարժեքը վերցված է PONS-ից և Netzverb-ից և համեմատված գերմաներեն իմաստի հետ,",
        "հայերեն համարժեքը վերցված է Nayiri կայքի գերմաներեն-հայերեն բառարաններից՝ արդիականության ստուգմամբ,",
        "իրավական և վարչական եզրույթների համար կայունացած եզրութաբանության աղբյուրը ՀՀ աշխատանքային օրենսգիրքն է,",
        "եթե կայունացած համարժեք չկա, տրվում է նկարագրական համարժեք կամ բացատրություն, ոչ թե մոլորեցնող թարգմանություն։",
      ],
    },
    sources: {
      eyebrow: "Աղբյուրներ",
      title: "Մատենագիտություն",
      intro:
        "Թեզի աղբյուրների ամբողջական ցանկը՝ ըստ լեզուների (բնագրի լեզվով)։ Բացեք խումբը՝ ցանկը տեսնելու համար։",
      groups: {
        am: "Հայերեն աղբյուրներ",
        en: "Անգլերեն աղբյուրներ (բառարանագրության տեսություն)",
        ru: "Ռուսերեն աղբյուրներ",
        de: "Գերմաներեն աղբյուրներ",
      },
    },
    author:
      "Բառարանի հեղինակ՝ Վիկտորյա Սարգսյան։ Երևանի պետական համալսարան, Եվրոպական լեզուների և հաղորդակցության ֆակուլտետ, միջմշակութային հաղորդակցություն (գերմաներեն), 2027։",
  },
};
