// Карточка слова (раздел 3 PROJECT.md): переводы, описание, примеры,
// коллокации. Пустые блоки не рендерятся. Раскладка в две колонки на
// широких экранах (раздел «Дашборд», ITERATIONS.md итерация 3) — больше
// видно за один экран, без лишней прокрутки.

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
import { useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";
import type { WordEntry } from "@/types";

// id секций для якорей оглавления слева (Sidebar.tsx) — проставляются только
// на первой карточке результата, см. App.tsx.
export const SECTION_IDS = {
  translations: "section-translations",
  description: "section-description",
  examples: "section-examples",
  collocations: "section-collocations",
  extra: "section-extra",
} as const;

function SourceNote({ source }: { source?: string }) {
  const { t } = useI18n();
  if (!source) return null;
  const match = source.match(/^DWDS:\s*(\S+)$/);
  if (!match) {
    return <p className="text-xs text-muted-foreground">{t("sourceLabel")} {source}</p>;
  }
  return (
    <p className="text-xs text-muted-foreground">
      {t("sourceLabel")}{" "}
      <a
        href={`https://${match[1]}`}
        target="_blank"
        rel="noreferrer"
        className="underline hover:text-foreground"
      >
        {source}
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

export function WordCard({ entry, anchors = false }: { entry: WordEntry; anchors?: boolean }) {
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
    <Card>
      <CardContent className="space-y-4 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0 lg:space-y-0">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-medium">
              <WordParts parts={entry.de.parts ?? [{ text: entry.lemma, kind: "root" }]} />
            </h2>
            <LevelBadge level={entry.level} />
          </div>
          {entry.pos !== "other" && (
            <div className="text-sm text-muted-foreground">{POS_LABEL[entry.pos]}</div>
          )}
        </div>

        <div className="lg:col-span-2">
          <Separator className="my-4" />
        </div>

        {/* Левая колонка: переводы + описание + доп. сведения */}
        <div className="space-y-4">
          <div id={id("translations")} className="space-y-3">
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

        <div className="lg:col-span-2">
          <PartsLegend />
        </div>
      </CardContent>
    </Card>
  );
}
