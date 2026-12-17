// «Слово дня» на главной (итерация 12). Переписано в итерации 13: прежний
// переключатель «Стекло / Яркий» убран вместе с обеими палитрами, которые он
// сравнивал (глассморфизм итерации 11 и неоновая --vivid-* заплатка
// итерации 12) — пользователь прямо попросила не оставлять ничего из
// прошлого дизайна и взять цвета с присланных референсов (digitXall).
// Карточка теперь использует тот же меш-градиент, что и карточки категорий
// (src/lib/meshGradients.ts), чтобы вся главная читалась как одна система.
// Слово детерминированно выбирается по дате — см. src/lib/wordOfDay.ts;
// цвет карточки берётся тем же приёмом, но с другим «тоталом», чтобы не
// совпадать по дате с выбором слова.

import { AudioButton } from "@/components/AudioButton";
import { LevelBadge } from "@/components/LevelBadge";
import { GENDER_DOT_COLOR } from "@/lib/gender";
import type { LemmaGroup } from "@/lib/groupEntries";
import { useI18n } from "@/lib/i18n";
import { MESH_STYLES, meshStyle } from "@/lib/meshGradients";
import { useSettings } from "@/lib/settings";
import { fitWord } from "@/lib/typography";
import { wordOfDayIndex } from "@/lib/wordOfDay";

export function WordOfDay({ group, onOpen }: { group: LemmaGroup; onOpen: (lemma: string) => void }) {
  const { t } = useI18n();
  const { showRu, showAm } = useSettings();

  const entry = group.meanings[0];
  const article = entry.de.article;
  const example = entry.examplesDe[0]?.text;
  // Точка рода + артикль + слово — в одну строку; только очень длинные слова
  // (Arbeitsunfähigkeitsbescheinigung) уходят под артикль, чтобы не мельчить.
  const titleToFit =
    article && entry.de.word.length <= 18 ? `——${article}\u00a0${entry.de.word}` : entry.de.word;
  const style = meshStyle(wordOfDayIndex(MESH_STYLES.length));

  return (
    <div>
      <div className="mb-4 text-xs leading-[1.3] font-semibold tracking-wide text-muted-foreground">
        {t("wordOfDayEyebrow")}
      </div>
      <div
        className="rounded-3xl p-6 text-white shadow-md md:p-10"
        style={{ background: `var(${style.gradient})` }}
      >
        <div className="@container flex flex-wrap items-center gap-3">
          <h2
            className="leading-[1.1] font-bold tracking-tight"
            style={{ fontSize: fitWord(titleToFit, 3) }}
          >
            {article && (
              <span
                className="mr-3 inline-block size-4 align-middle rounded-full ring-2 ring-white/80"
                style={{ background: GENDER_DOT_COLOR[article] }}
                aria-hidden
              />
            )}
            {article && <span className="font-normal text-white/70">{article} </span>}
            {entry.de.word}
          </h2>
          <AudioButton entry={entry} lang="de" />
          <LevelBadge level={entry.level} onColor />
        </div>

        <p className="mt-4 max-w-xl text-white/90">{entry.description}</p>

        {(showRu || showAm) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {showAm && (
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur-sm">
                AM · {entry.am.word}
              </span>
            )}
            {showRu && (
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur-sm">
                RU · {entry.ru.word}
              </span>
            )}
          </div>
        )}

        {example && (
          <p className="mt-4 max-w-xl border-t border-white/25 pt-4 text-sm leading-[1.5] text-white/80 italic">
            {example}
          </p>
        )}

        <button
          type="button"
          onClick={() => onOpen(group.lemma)}
          className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
        >
          {t("wordOfDayOpen")}
        </button>
      </div>
    </div>
  );
}
