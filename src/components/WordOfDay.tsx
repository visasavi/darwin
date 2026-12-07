// «Слово дня» на главной (итерация 12, запрос пользователя: рубрика слово дня
// + посмотреть вживую два направления дизайна — текущий глассморфизм
// (итерация 11) и новый плотный цветной стиль с жёсткими тенями и стикерами
// по референсам пользователя (Aardvark, Creative Ops, OnHand). Переключатель
// стиля даёт сравнить оба варианта прямо на сайте, а не на мокапах —
// решение, какой стиль брать дальше для всего сайта, зависит от этого.
// Слово детерминированно выбирается по дате — см. src/lib/wordOfDay.ts.

import { useState } from "react";

import { AudioButton } from "@/components/AudioButton";
import { GENDER_DOT_COLOR } from "@/lib/gender";
import type { LemmaGroup } from "@/lib/groupEntries";
import { useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";

type Variant = "glass" | "bold";

function StyleToggle({ variant, setVariant }: { variant: Variant; setVariant: (v: Variant) => void }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-1 rounded-full border border-border/60 bg-card/70 p-0.5 text-xs backdrop-blur-sm">
      <span className="hidden px-2 text-muted-foreground sm:inline">{t("wordOfDayStyleLabel")}:</span>
      {(["glass", "bold"] as const).map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => setVariant(v)}
          className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
            variant === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
          }`}
        >
          {t(v === "glass" ? "wordOfDayStyleGlass" : "wordOfDayStyleBold")}
        </button>
      ))}
    </div>
  );
}

export function WordOfDay({ group, onOpen }: { group: LemmaGroup; onOpen: (lemma: string) => void }) {
  const { t } = useI18n();
  const { showRu, showAm } = useSettings();
  const [variant, setVariant] = useState<Variant>("bold");

  const entry = group.meanings[0];
  const article = entry.de.article;
  const example = entry.examplesDe[0]?.text;

  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center justify-end">
        <StyleToggle variant={variant} setVariant={setVariant} />
      </div>

      {variant === "glass" ? (
        <div className="rounded-3xl border border-white/40 bg-card/55 p-6 shadow-lg backdrop-blur-xl md:p-8">
          <div className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            {t("wordOfDayEyebrow")}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {article && (
              <span
                className="inline-block size-3 shrink-0 rounded-full"
                style={{ background: GENDER_DOT_COLOR[article] }}
                aria-hidden
              />
            )}
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              {article && <span className="font-normal text-muted-foreground">{article} </span>}
              {entry.de.word}
            </h2>
            <AudioButton entry={entry} lang="de" />
          </div>
          <p className="mt-3 max-w-xl text-foreground/80">{entry.description}</p>
          <div className="mt-2 space-y-0.5 text-sm text-muted-foreground">
            {showRu && <p>RU · {entry.ru.word}</p>}
            {showAm && <p>AM · {entry.am.word}</p>}
          </div>
          {example && (
            <p className="mt-4 max-w-xl rounded-xl bg-muted/60 p-3 text-sm text-foreground/70 italic">
              «&nbsp;{example}&nbsp;»
            </p>
          )}
          <button
            type="button"
            onClick={() => onOpen(group.lemma)}
            className="mt-4 text-sm font-medium text-primary hover:underline"
          >
            {t("wordOfDayOpen")}
          </button>
        </div>
      ) : (
        <div className="relative">
          <div
            className="absolute -top-4 left-6 z-10 rounded-full border-[3px] border-foreground bg-primary px-4 py-1 text-xs font-black tracking-wide text-primary-foreground uppercase shadow-[4px_4px_0_var(--foreground)]"
            style={{ transform: "rotate(-4deg)" }}
          >
            {t("wordOfDayEyebrow")}
          </div>
          <div className="rounded-2xl border-[3px] border-foreground bg-brand-yellow p-6 pt-8 shadow-[8px_8px_0_var(--foreground)] md:p-8 md:pt-10">
            <div className="flex flex-wrap items-center gap-3">
              {article && (
                <span
                  className="inline-block size-4 shrink-0 rounded-full border-2 border-foreground"
                  style={{ background: GENDER_DOT_COLOR[article] }}
                  aria-hidden
                />
              )}
              <h2 className="text-4xl font-black tracking-tight text-brand-yellow-foreground md:text-5xl">
                {article && <span className="font-bold">{article} </span>}
                {entry.de.word}
              </h2>
              <AudioButton entry={entry} lang="de" />
            </div>

            <div
              className="mt-4 inline-block max-w-xl rounded-xl border-[3px] border-foreground bg-card px-4 py-3 shadow-[5px_5px_0_var(--foreground)]"
              style={{ transform: "rotate(1deg)" }}
            >
              <p className="text-sm font-medium text-foreground">{entry.description}</p>
              {(showRu || showAm) && (
                <div className="mt-1 space-y-0.5 text-xs font-semibold text-foreground/70">
                  {showRu && <p>RU · {entry.ru.word}</p>}
                  {showAm && <p>AM · {entry.am.word}</p>}
                </div>
              )}
            </div>

            {example && (
              <div
                className="mt-4 block max-w-xl rounded-xl border-[3px] border-foreground bg-accent px-4 py-3 shadow-[5px_5px_0_var(--foreground)] md:inline-block"
                style={{ transform: "rotate(-1deg)" }}
              >
                <p className="text-sm font-medium text-accent-foreground italic">«&nbsp;{example}&nbsp;»</p>
              </div>
            )}

            <div>
              <button
                type="button"
                onClick={() => onOpen(group.lemma)}
                className="mt-5 rounded-full border-[3px] border-foreground bg-foreground px-5 py-2 text-sm font-black tracking-wide text-background uppercase shadow-[4px_4px_0_var(--primary)] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_var(--primary)]"
              >
                {t("wordOfDayOpen")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
