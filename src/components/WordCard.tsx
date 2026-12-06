// Карточка слова (раздел 3 PROJECT.md): переводы, описание, примеры,
// коллокации. Пустые блоки не рендерятся. Раскладка в две колонки на
// широких экранах (раздел «Дашборд», ITERATIONS.md итерация 3) — больше
// видно за один экран, без лишней прокрутки.
//
// Одна карточка = одно слово (лемма), а не одна строка таблицы: если у слова
// несколько значений, все они показываются внутри одной карточки, пронумерованные
// как в исходном словаре (1, 1a, 2, 3aα…) — запрос пользователя, итерация 5,
// см. ITERATIONS.md. Homonym (I/II) — это разные слова, для них отдельные карточки
// (группировка — см. src/lib/groupEntries.ts).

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
  return <div className="pl-10 text-xs text-muted-foreground">{bits.join(" · ")}</div>;
}

// Одно значение слова (одна строка исходной таблицы) — со своим переводом,
// описанием, примерами и коллокациями, т.к. всё это у разных значений своё.
function MeaningBlock({
  entry,
  anchors,
  numberLabel,
}: {
  entry: WordEntry;
  anchors: boolean;
  numberLabel?: string; // "1a", "3aα" и т.д. — показывается, только если значений больше одного
}) {
  const { t } = useI18n();
  const { showRu, showAm } = useSettings();

  const POS_LABEL: Record<string, string> = {
    noun: t("posNoun"),
    verb: t("posVerb"),
    adj: t("posAdj"),
    adv: t("posAdv"),
    other: "",
  };

  const extraNotes = [entry.synonyms, entry.antonyms, entry.wordFormation].filter(Boolean);
  const hasExtra = extraNotes.length > 0 || (entry.tags && entry.tags.length > 0);
  const showRuRow = showRu && entry.ru.word;
  const showAmRow = showAm && entry.am.word;

  const id = (key: keyof typeof SECTION_IDS) => (anchors ? SECTION_IDS[key] : undefined);

  return (
    <div className="space-y-4 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0 lg:space-y-0">
      {numberLabel && (
        <div className="lg:col-span-2 flex items-center gap-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
            {numberLabel}
          </span>
          {entry.pos !== "other" && (
            <span className="text-sm text-muted-foreground">{POS_LABEL[entry.pos]}</span>
          )}
          <LevelBadge level={entry.level} />
        </div>
      )}

      {/* Левая колонка: переводы + описание + доп. сведения */}
      <div className="space-y-4">
        <div id={id("translations")} className="space-y-3">
          {!numberLabel && (
            <div className="flex items-center gap-2">
              {entry.pos !== "other" && (
                <span className="text-sm text-muted-foreground">{POS_LABEL[entry.pos]}</span>
              )}
              <LevelBadge level={entry.level} />
            </div>
          )}
          <div className="text-xs font-medium tracking-wide text-muted-foreground">
            {t("sectionTranslations")}
          </div>

          <TranslationRow
            lang="DE"
            word={<WordParts parts={entry.de.parts ?? [{ text: entry.de.word, kind: "root" }]} />}
            transcription={entry.de.transcription}
            audio={<AudioButton entry={entry} lang="de" />}
            extra={
              <>
                {entry.de.pluralParts && (
                  <div>
                    {t("pluralLabel")} <WordParts parts={entry.de.pluralParts} />
                  </div>
                )}
                {entry.de.pluralNote && <div>{entry.de.pluralNote}</div>}
              </>
            }
          />
          <GrammarLine entry={entry} />

          {showRuRow && (
            <TranslationRow
              lang="RU"
              word={entry.ru.word}
              audio={<AudioButton entry={entry} lang="ru" />}
            />
          )}

          {showAmRow && (
            <TranslationRow
              lang="AM"
              word={
                entry.am.needsReview ? (
                  <Tooltip>
                    <TooltipTrigger
                      render={<span className="cursor-help underline decoration-dotted" />}
                    >
                      {entry.am.word}
                    </TooltipTrigger>
                    <TooltipContent>{t("needsReviewTooltip")}</TooltipContent>
                  </Tooltip>
                ) : (
                  entry.am.word
                )
              }
              audio={<AudioButton entry={entry} lang="am" />}
            />
          )}
        </div>

        <Separator />

        <div id={id("description")} className="space-y-1">
          <div className="text-xs font-medium tracking-wide text-muted-foreground">
            {t("sectionDescription")}
          </div>
          <p className="text-sm">{entry.description}</p>
          {entry.note && <p className="text-sm text-muted-foreground">{entry.note}</p>}
        </div>

        {hasExtra && (
          <>
            <Separator />
            <div id={id("extra")} className="space-y-1 text-sm text-muted-foreground">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">
                {t("sectionExtra")}
              </div>
              {entry.synonyms && <div>{t("synonymsLabel")} {entry.synonyms}</div>}
              {entry.antonyms && <div>{t("antonymsLabel")} {entry.antonyms}</div>}
              {entry.wordFormation && <div>{t("wordFormationLabel")} {entry.wordFormation}</div>}
              {entry.tags && entry.tags.length > 0 && (
                <div>{t("topicLabel")} {entry.tags.join(", ")}</div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Правая колонка: примеры + коллокации */}
      <div className="mt-4 space-y-4 lg:mt-0 lg:border-l lg:pl-8">
        {entry.examplesDe.length > 0 && (
          <div id={id("examples")} className="space-y-1">
            <div className="text-xs font-medium tracking-wide text-muted-foreground">
              {t("sectionExamples")}
            </div>
            <ExampleList examples={entry.examplesDe} />
            <SourceNote source={entry.source} />
          </div>
        )}

        {entry.examplesDe.length > 0 && entry.collocations.length > 0 && <Separator />}

        {entry.collocations.length > 0 && (
          <div id={id("collocations")} className="space-y-2">
            <div className="text-xs font-medium tracking-wide text-muted-foreground">
              {t("sectionCollocations")}
            </div>
            <CollocationGraph word={entry.lemma} collocations={entry.collocations} />
          </div>
        )}
      </div>
    </div>
  );
}

export function WordCard({ group, anchors = false }: { group: LemmaGroup; anchors?: boolean }) {
  const { meanings, lemma } = group;
  const headerEntry = meanings.find((m) => m.de.word === lemma) ?? meanings[0];
  const multiple = meanings.length > 1;

  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-2xl font-medium">
          <WordParts parts={headerEntry.de.parts ?? [{ text: lemma, kind: "root" }]} />
        </h2>

        <Separator />

        {meanings.map((entry, i) => (
          <div key={entry.id}>
            {i > 0 && <Separator className="my-4" />}
            <MeaningBlock
              entry={entry}
              anchors={anchors && i === 0}
              numberLabel={multiple ? (entry.meaningNumber ?? String(i + 1)) : undefined}
            />
          </div>
        ))}

        <PartsLegend />
      </CardContent>
    </Card>
  );
}
