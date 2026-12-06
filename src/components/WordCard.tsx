// Карточка слова (раздел 3 PROJECT.md): переводы, описание, примеры,
// коллокации. Пустые блоки не рендерятся.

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
import type { WordEntry } from "@/types";

const POS_LABEL: Record<string, string> = {
  noun: "существительное",
  verb: "глагол",
  adj: "прилагательное",
  adv: "наречие",
  other: "",
};

// Откуда взят пример (раздел 5 ITERATIONS.md, пункт 5 запроса пользователя:
// у примеров должна быть ссылка на источник). Колонка Quelle исходной таблицы —
// либо "DWDS: dwds.de/wb/<slug>" (превращаем в ссылку), либо пояснение, что
// статьи в DWDS нет (показываем как есть).
function SourceNote({ source }: { source?: string }) {
  if (!source) return null;
  const match = source.match(/^DWDS:\s*(\S+)$/);
  if (!match) {
    return <p className="text-xs text-muted-foreground">Источник: {source}</p>;
  }
  return (
    <p className="text-xs text-muted-foreground">
      Источник:{" "}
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
  const bits: string[] = [];
  if (entry.de.genitive) bits.push(`род. п.: ${entry.de.genitive}`);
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

export function WordCard({ entry }: { entry: WordEntry }) {
  const extraNotes = [entry.synonyms, entry.antonyms, entry.wordFormation].filter(Boolean);
  const hasExtra = extraNotes.length > 0 || (entry.tags && entry.tags.length > 0);

  return (
    <Card>
      <CardContent className="space-y-4">
        <div>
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

        <Separator />

        <div className="space-y-3">
          <div className="text-xs font-medium tracking-wide text-muted-foreground">ПЕРЕВОДЫ</div>

          <TranslationRow
            lang="DE"
            word={<WordParts parts={entry.de.parts ?? [{ text: entry.de.word, kind: "root" }]} />}
            transcription={entry.de.transcription}
            audio={<AudioButton entry={entry} lang="de" />}
            extra={
              <>
                {entry.de.pluralParts && (
                  <div>
                    мн. ч.: <WordParts parts={entry.de.pluralParts} />
                  </div>
                )}
                {entry.de.pluralNote && <div>{entry.de.pluralNote}</div>}
              </>
            }
          />
          <GrammarLine entry={entry} />

          {entry.ru.word && (
            <TranslationRow
              lang="RU"
              word={entry.ru.word}
              audio={<AudioButton entry={entry} lang="ru" />}
            />
          )}

          {entry.am.word && (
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
                    <TooltipContent>Перевод требует проверки</TooltipContent>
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

        <div className="space-y-1">
          <div className="text-xs font-medium tracking-wide text-muted-foreground">ОПИСАНИЕ</div>
          <p className="text-sm">{entry.description}</p>
          {entry.note && <p className="text-sm text-muted-foreground">{entry.note}</p>}
        </div>

        {entry.examplesDe.length > 0 && (
          <>
            <Separator />
            <div className="space-y-1">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">ПРИМЕРЫ</div>
              <ExampleList examples={entry.examplesDe} />
              <SourceNote source={entry.source} />
            </div>
          </>
        )}

        {entry.collocations.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">
                КОЛЛОКАЦИИ
              </div>
              <CollocationGraph word={entry.lemma} collocations={entry.collocations} />
            </div>
          </>
        )}

        {hasExtra && (
          <>
            <Separator />
            <div className="space-y-1 text-sm text-muted-foreground">
              {entry.synonyms && <div>Синонимы: {entry.synonyms}</div>}
              {entry.antonyms && <div>Антонимы: {entry.antonyms}</div>}
              {entry.wordFormation && <div>Словообразование: {entry.wordFormation}</div>}
              {entry.tags && entry.tags.length > 0 && <div>Тема: {entry.tags.join(", ")}</div>}
            </div>
          </>
        )}

        <PartsLegend />
      </CardContent>
    </Card>
  );
}
