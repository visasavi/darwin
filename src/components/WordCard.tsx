// Карточка слова (раздел 3 PROJECT.md): переводы, описание, примеры,
// коллокации. Пустые блоки не рендерятся. Раскладка в две колонки на
// широких экранах (раздел «Дашборд», ITERATIONS.md итерация 3) — больше
// видно за один экран, без лишней прокрутки.
//
// Одна карточка = одно слово (лемма), а не одна строка таблицы (итерация 5) —
// см. src/lib/groupEntries.ts. Значения внутри карточки дополнительно
// укрупнены и пронумерованы простыми числами без букв (итерация 6,
// см. ITERATIONS.md и src/lib/groupMeanings.ts): слово, транскрипция и
// грамматика показываются один раз на укрупнённое значение, а не на каждое
// мелкое под-значение DWDS.

import type { ReactNode } from "react";

import { AudioButton } from "@/components/AudioButton";
import { CollocationList } from "@/components/CollocationList";
import { ExampleList } from "@/components/ExampleList";
import { Government } from "@/components/Government";
import { LevelBadge } from "@/components/LevelBadge";
import { PartsLegend } from "@/components/PartsLegend";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TranslationRow } from "@/components/TranslationRow";
import { WordParts } from "@/components/WordParts";
import { categoryLabel } from "@/lib/categories";
import type { LemmaGroup } from "@/lib/groupEntries";
import { groupMeanings } from "@/lib/groupMeanings";
import { useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";
import { fitWord } from "@/lib/typography";
import type { WordEntry } from "@/types";

// Акцентный заголовок раздела (переводы/описание/примеры/коллокации/доп.
// сведения) — цветная полоска + цветной текст вместо прежнего одинакового
// серого для всех разделов (итерация 10, пункт 8 в запросе пользователя:
// "чтобы по цветам человек сразу понимал, где обьяснение, где пример").
// Заменяет собой прежнее оглавление слева (Sidebar.tsx), убранное в этой же
// итерации.
function SectionLabel({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <div
      className="border-l-[3px] pl-2 text-xs leading-[1.3] font-semibold tracking-wide"
      style={{ borderColor: accent, color: accent }}
    >
      {children}
    </div>
  );
}

function SourceNote({ source }: { source?: WordEntry["source"] }) {
  const { t } = useI18n();
  if (!source) return null;
  if (!source.url) {
    return <p className="text-xs text-muted-foreground">{t("sourceLabel")} {source.label}</p>;
  }
  return (
    <p className="text-xs text-muted-foreground">
      {t("sourceLabel")}{" "}
      <a href={source.url} target="_blank" rel="noreferrer" className="underline hover:text-foreground">
        {source.label}
      </a>
    </p>
  );
}

function GrammarLine({ entry }: { entry: WordEntry }) {
  const { t } = useI18n();
  const bits: string[] = [];
  if (entry.de.genitive) bits.push(`${t("genitiveLabel")} ${entry.de.genitive}`);
  if (entry.de.adjective?.comparative) {
    bits.push(
      `Komparativ: ${entry.de.adjective.comparative}` +
        (entry.de.adjective.superlative ? ` · Superlativ: ${entry.de.adjective.superlative}` : ""),
    );
  }
  if (bits.length === 0) return null;
  return <div className="text-xs text-muted-foreground">{bits.join(" · ")}</div>;
}

// Формы глагола — отдельный блок вместо мелкой серой строки (итерация 20).
// Управление (Akk/Dat/предлоги) зависит от значения, поэтому показывается не
// здесь, а у каждого значения — см. SenseItem.
function VerbForms({ entry }: { entry: WordEntry }) {
  const { t } = useI18n();
  const verb = entry.de.verb;
  if (!verb) return null;
  const forms = [
    ["Präsens", verb.present],
    ["Präteritum", verb.preterite],
    ["Perfekt", verb.participle],
  ].filter(([, form]) => form);
  if (forms.length === 0) return null;

  return (
    <div className="space-y-2">
      <SectionLabel accent="var(--accent-collocations)">{t("sectionGrammar")}</SectionLabel>
      <dl lang="de" className="flex flex-wrap gap-2">
        {forms.map(([label, form]) => (
          <div key={label} className="rounded-lg bg-secondary px-3 py-1.5">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-sm font-medium">{form}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-muted-foreground">{t("governmentAbbreviations")}</p>
    </div>
  );
}

function uniqueNonEmpty(values: (string | undefined)[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const v of values) {
    if (!v || seen.has(v)) continue;
    seen.add(v);
    result.push(v);
  }
  return result;
}

// Один под-пункт значения (бывший Bed.-Nr. вроде "3aα") — своя часть речи
// (если отличается), своё описание и свой перевод RU/AM, т.к. это иногда
// действительно разные нюансы. Форма слова повторяется только если отличается
// от основной (см. случай abbauen → abgebaut, причастие-прилагательное).
function SenseItem({
  sense,
  primaryWord,
  showRu,
  showAm,
}: {
  sense: WordEntry;
  primaryWord: string;
  showRu: boolean;
  showAm: boolean;
}) {
  const { t } = useI18n();
  const POS_LABEL: Record<string, string> = {
    noun: t("posNoun"),
    verb: t("posVerb"),
    adj: t("posAdj"),
    adv: t("posAdv"),
    other: "",
  };
  const altWord = sense.de.word !== primaryWord;

  return (
    <li className="space-y-0.5">
      <div className="text-sm">
        {altWord && (
          <span className="mr-1.5 font-medium">
            <WordParts parts={sense.de.parts ?? [{ text: sense.de.word, kind: "root" }]} />
            {sense.pos !== "other" && (
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                ({POS_LABEL[sense.pos]})
              </span>
            )}
            {" — "}
          </span>
        )}
        {sense.description}
        {sense.note && <span className="text-muted-foreground"> — {sense.note}</span>}
      </div>
      <Government entry={sense} />
      {(showRu && sense.ru.word) || (showAm && sense.am.word) ? (
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 pl-3 text-sm text-muted-foreground">
          {showAm && sense.am.word && (
            <span className="flex items-center gap-1">
              AM:{" "}
              {sense.am.needsReview ? (
                <Tooltip>
                  <TooltipTrigger render={<span className="cursor-help underline decoration-dotted" />}>
                    {sense.am.word}
                  </TooltipTrigger>
                  <TooltipContent>{t("needsReviewTooltip")}</TooltipContent>
                </Tooltip>
              ) : (
                sense.am.word
              )}
              <AudioButton entry={sense} lang="am" />
            </span>
          )}
          {showRu && sense.ru.word && (
            <span className="flex items-center gap-1">
              RU: {sense.ru.word}
              <AudioButton entry={sense} lang="ru" />
            </span>
          )}
        </div>
      ) : null}
    </li>
  );
}

function MeaningGroupBlock({
  group,
  numberLabel,
}: {
  group: ReturnType<typeof groupMeanings>[number];
  numberLabel?: string; // "1", "2"… — показывается, только если значений больше одного
}) {
  const { t, lang } = useI18n();
  const { showRu, showAm } = useSettings();
  const { senses, examples, collocations } = group;

  const primary = senses.find((s) => s.de.word === senses[0].lemma) ?? senses[0];
  const POS_LABEL: Record<string, string> = {
    noun: t("posNoun"),
    verb: t("posVerb"),
    adj: t("posAdj"),
    adv: t("posAdv"),
    other: "",
  };

  const extraNotes = uniqueNonEmpty([
    ...senses.map((s) => s.synonyms),
    ...senses.map((s) => s.antonyms),
    ...senses.map((s) => s.wordFormation),
  ]);
  const tags = uniqueNonEmpty(senses.flatMap((s) => s.tags ?? []));
  const hasExtra = extraNotes.length > 0 || tags.length > 0;

  const source = senses.find((s) => s.source)?.source;

  return (
    <div className="space-y-5 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:gap-y-0 lg:space-y-0">
      {numberLabel && (
        <div className="flex items-center gap-2.5 lg:col-span-2 lg:mb-4">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
            {numberLabel}
          </span>
          {primary.pos !== "other" && (
            <span className="text-sm text-muted-foreground">{POS_LABEL[primary.pos]}</span>
          )}
        </div>
      )}

      {/* Левая колонка: переводы + описание + доп. сведения */}
      <div className="space-y-5">
        <div className="space-y-2.5">
          {!numberLabel && primary.pos !== "other" && (
            <div className="text-sm text-muted-foreground">{POS_LABEL[primary.pos]}</div>
          )}
          <SectionLabel accent="var(--accent-translations)">{t("sectionTranslations")}</SectionLabel>

          <TranslationRow
            lang="DE"
            word={<WordParts parts={primary.de.parts ?? [{ text: primary.de.word, kind: "root" }]} />}
            transcription={primary.de.transcription}
            audio={<AudioButton entry={primary} lang="de" />}
            extra={
              <>
                {primary.de.pluralParts && (
                  <div>
                    {t("pluralLabel")} <WordParts parts={primary.de.pluralParts} />
                  </div>
                )}
                {primary.de.pluralNote && <div>{primary.de.pluralNote}</div>}
                <GrammarLine entry={primary} />
              </>
            }
          />
        </div>

        {primary.pos === "verb" && <VerbForms entry={primary} />}

        <Separator />

        <div className="space-y-2">
          <SectionLabel accent="var(--accent-description)">{t("sectionDescription")}</SectionLabel>
          <ul className="space-y-2">
            {senses.map((sense) => (
              <SenseItem
                key={sense.id}
                sense={sense}
                primaryWord={primary.de.word}
                showRu={showRu}
                showAm={showAm}
              />
            ))}
          </ul>
        </div>

        {hasExtra && (
          <>
            <Separator />
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <SectionLabel accent="var(--accent-extra)">{t("sectionExtra")}</SectionLabel>
              {extraNotes.map((note) => (
                <div key={note}>{note}</div>
              ))}
              {tags.length > 0 && <div>{t("topicLabel")} {tags.map((tag) => categoryLabel(tag, lang)).join(", ")}</div>}
            </div>
          </>
        )}
      </div>

      {/* Правая колонка: примеры + коллокации */}
      <div className="mt-5 space-y-5 lg:mt-0 lg:border-l lg:pl-10">
        {examples.length > 0 && (
          <div className="space-y-2 rounded-lg bg-[color-mix(in_oklch,var(--accent-examples),transparent_82%)] p-3">
            <SectionLabel accent="var(--accent-examples)">{t("sectionExamples")}</SectionLabel>
            <ExampleList examples={examples} />
            <SourceNote source={source} />
          </div>
        )}

        {examples.length > 0 && collocations.length > 0 && <Separator />}

        {collocations.length > 0 && (
          <div className="space-y-2">
            <SectionLabel accent="var(--accent-collocations)">{t("sectionCollocations")}</SectionLabel>
            <CollocationList collocations={collocations} />
          </div>
        )}
      </div>
    </div>
  );
}

export function WordCard({ group }: { group: LemmaGroup }) {
  const { meanings, lemma } = group;
  const headerEntry = meanings.find((m) => m.de.word === lemma) ?? meanings[0];
  const groups = groupMeanings(meanings);
  const multiple = groups.length > 1;

  return (
    <Card className="[--card-spacing:--spacing(6)]">
      <CardContent className="space-y-5">
        <div className="@container flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className="font-semibold" style={{ fontSize: fitWord(headerEntry.de.word, 1.875) }}>
            <WordParts parts={headerEntry.de.parts ?? [{ text: lemma, kind: "root" }]} />
          </h2>
          {/* Уровень один на всё слово: в таблице он не различается по значениям */}
          <LevelBadge level={headerEntry.level} />
        </div>

        <Separator />

        {groups.map((g, i) => (
          <div key={g.number}>
            {i > 0 && <Separator className="my-5" />}
            <MeaningGroupBlock group={g} numberLabel={multiple ? g.number : undefined} />
          </div>
        ))}

        <PartsLegend />
      </CardContent>
    </Card>
  );
}
