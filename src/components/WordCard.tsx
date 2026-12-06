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

import { AudioButton } from "@/components/AudioButton";
import { CollocationGraph } from "@/components/CollocationGraph";
import { ExampleList } from "@/components/ExampleList";
import { LevelBadge } from "@/components/LevelBadge";
import { PartsLegend } from "@/components/PartsLegend";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TranslationRow } from "@/components/TranslationRow";
import { WordParts } from "@/components/WordParts";
import type { LemmaGroup } from "@/lib/groupEntries";
import { groupMeanings } from "@/lib/groupMeanings";
import { useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";
import type { WordEntry } from "@/types";

// id секций для якорей оглавления слева (Sidebar.tsx) — проставляются только
// на первом значении первой карточки результата, см. App.tsx.
export const SECTION_IDS = {
  translations: "section-translations",
  description: "section-description",
  examples: "section-examples",
  collocations: "section-collocations",
  extra: "section-extra",
} as const;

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
  if (entry.de.verb?.present) bits.push(`Präsens: ${entry.de.verb.present}`);
  if (entry.de.verb?.preterite) bits.push(`Präteritum: ${entry.de.verb.preterite}`);
  if (entry.de.verb?.participle) bits.push(`Partizip II: ${entry.de.verb.participle}`);
  if (entry.de.adjective?.comparative) {
    bits.push(
      `Komparativ: ${entry.de.adjective.comparative}` +
        (entry.de.adjective.superlative ? ` · Superlativ: ${entry.de.adjective.superlative}` : ""),
    );
  }
  if (bits.length === 0) return null;
  return <div className="text-xs text-muted-foreground">{bits.join(" · ")}</div>;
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
      {(showRu && sense.ru.word) || (showAm && sense.am.word) ? (
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 pl-3 text-sm text-muted-foreground">
          {showRu && sense.ru.word && (
            <span className="flex items-center gap-1">
              RU: {sense.ru.word}
              <AudioButton entry={sense} lang="ru" />
            </span>
          )}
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
        </div>
      ) : null}
    </li>
  );
}

function MeaningGroupBlock({
  group,
  anchors,
  numberLabel,
}: {
  group: ReturnType<typeof groupMeanings>[number];
  anchors: boolean;
  numberLabel?: string; // "1", "2"… — показывается, только если значений больше одного
}) {
  const { t } = useI18n();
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

  const id = (key: keyof typeof SECTION_IDS) => (anchors ? SECTION_IDS[key] : undefined);
  const source = senses.find((s) => s.source)?.source;

  return (
    <div className="space-y-4 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0 lg:space-y-0">
      {numberLabel && (
        <div className="lg:col-span-2 flex items-center gap-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
            {numberLabel}
          </span>
          {primary.pos !== "other" && (
            <span className="text-sm text-muted-foreground">{POS_LABEL[primary.pos]}</span>
          )}
          <LevelBadge level={primary.level} />
        </div>
      )}

      {/* Левая колонка: переводы + описание + доп. сведения */}
      <div className="space-y-4">
        <div id={id("translations")} className="space-y-2">
          {!numberLabel && (
            <div className="flex items-center gap-2">
              {primary.pos !== "other" && (
                <span className="text-sm text-muted-foreground">{POS_LABEL[primary.pos]}</span>
              )}
              <LevelBadge level={primary.level} />
            </div>
          )}
          <div className="text-xs font-medium tracking-wide text-muted-foreground">
            {t("sectionTranslations")}
          </div>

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

        <Separator />

        <div id={id("description")} className="space-y-1">
          <div className="text-xs font-medium tracking-wide text-muted-foreground">
            {t("sectionDescription")}
          </div>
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
            <div id={id("extra")} className="space-y-1 text-sm text-muted-foreground">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">
                {t("sectionExtra")}
              </div>
              {extraNotes.map((note) => (
                <div key={note}>{note}</div>
              ))}
              {tags.length > 0 && <div>{t("topicLabel")} {tags.join(", ")}</div>}
            </div>
          </>
        )}
      </div>

      {/* Правая колонка: примеры + коллокации */}
      <div className="mt-4 space-y-4 lg:mt-0 lg:border-l lg:pl-8">
        {examples.length > 0 && (
          <div id={id("examples")} className="space-y-1">
            <div className="text-xs font-medium tracking-wide text-muted-foreground">
              {t("sectionExamples")}
            </div>
            <ExampleList examples={examples} />
            <SourceNote source={source} />
          </div>
        )}

        {examples.length > 0 && collocations.length > 0 && <Separator />}

        {collocations.length > 0 && (
          <div id={id("collocations")} className="space-y-2">
            <div className="text-xs font-medium tracking-wide text-muted-foreground">
              {t("sectionCollocations")}
            </div>
            <CollocationGraph word={primary.lemma} collocations={collocations} />
          </div>
        )}
      </div>
    </div>
  );
}

export function WordCard({ group, anchors = false }: { group: LemmaGroup; anchors?: boolean }) {
  const { meanings, lemma } = group;
  const headerEntry = meanings.find((m) => m.de.word === lemma) ?? meanings[0];
  const groups = groupMeanings(meanings);
  const multiple = groups.length > 1;

  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-2xl font-medium">
          <WordParts parts={headerEntry.de.parts ?? [{ text: lemma, kind: "root" }]} />
        </h2>

        <Separator />

        {groups.map((g, i) => (
          <div key={g.number}>
            {i > 0 && <Separator className="my-4" />}
            <MeaningGroupBlock group={g} anchors={anchors && i === 0} numberLabel={multiple ? g.number : undefined} />
          </div>
        ))}

        <PartsLegend />
      </CardContent>
    </Card>
  );
}
