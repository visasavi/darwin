// Отдельная страница «Кроссворд дня» (итерация 16, запрос пользователя:
// "добавь мне на мой сайт также кроссворды интерактивные, которые
// автоматически будут каждый день меняться"). Кроссворд собирается из
// словаря на лету (src/lib/crossword.ts) детерминированно по дате — у всех
// посетителей в один день один и тот же кроссворд, на следующий день другой,
// как и «слово дня» (та же идея, см. src/lib/wordOfDay.ts).
//
// Подсказкой к каждому слову может быть армянский перевод, русский перевод
// или немецкое толкование — переключатель общий для всего кроссворда
// (пользователь выбирает один режим, а не настраивает каждое слово
// отдельно). Ответы — всегда немецкие леммы: немецкий тут заучиваемый язык,
// как и во всём остальном словаре.
//
// По требованию пользователя кнопка "Проверить" всегда показывает итог —
// сколько слов разгадано верно, и подсвечивает каждую клетку (верно / неверно
// / пусто), а не просто тихо принимает ответ.

import { Puzzle, Sparkles } from "lucide-react";
import { useMemo, useRef, useState } from "react";

import {
  buildCrossword,
  CLUE_MODES,
  type ClueMode,
  type CrosswordPuzzle,
} from "@/lib/crossword";
import { dailyHash } from "@/lib/dailySeed";
import type { LemmaGroup } from "@/lib/groupEntries";
import { useI18n } from "@/lib/i18n";
import { meshStyle } from "@/lib/meshGradients";

type CellState = "correct" | "incorrect" | "empty";

function defaultClueMode(lang: "de" | "ru" | "am"): ClueMode {
  if (lang === "am") return "am";
  if (lang === "de") return "de";
  return "ru";
}

const HINT_LABEL_KEY: Record<ClueMode, "crosswordHintAm" | "crosswordHintRu" | "crosswordHintDe"> = {
  am: "crosswordHintAm",
  ru: "crosswordHintRu",
  de: "crosswordHintDe",
};

export function CrosswordPage({ groups, onBack }: { groups: LemmaGroup[]; onBack: () => void }) {
  const { t, lang } = useI18n();
  const [today] = useState(() => new Date());
  const puzzle = useMemo<CrosswordPuzzle | undefined>(() => buildCrossword(groups, today), [groups, today]);
  // Акцентный цвет страницы тоже «дня» — тот же дневной хэш, что выбирает
  // слова, задаёт и один из шести меш-градиентов сайта (итерация 17: автор
  // попросила кроссворд «цветной и интересный» — так акцент меняется вместе
  // с самим кроссвордом, а не выглядит прибитым гвоздями).
  const theme = useMemo(() => meshStyle(dailyHash(today)), [today]);

  const [clueMode, setClueMode] = useState<ClueMode>(() => defaultClueMode(lang));
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Record<string, CellState> | null>(null);
  const inputRefs = useRef(new Map<string, HTMLInputElement>());

  if (!puzzle) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <button type="button" onClick={onBack} className="text-sm text-muted-foreground hover:text-foreground">
          {t("backToDictionary")}
        </button>
        <div className="rounded-3xl bg-card p-8 text-sm text-muted-foreground shadow-sm">
          {t("crosswordUnavailable")}
        </div>
      </div>
    );
  }

  const focusCell = (row: number, col: number) => {
    inputRefs.current.get(`${row}-${col}`)?.focus();
  };

  const handleChange = (key: string, row: number, col: number, raw: string) => {
    const letter = raw.slice(-1).toUpperCase();
    setValues((prev) => ({ ...prev, [key]: letter }));
    setResult(null);
    if (!letter) return;
    const cell = puzzle.cells.get(key);
    if (!cell) return;
    const next =
      cell.primaryDirection === "across" ? { row, col: col + 1 } : { row: row + 1, col };
    if (puzzle.cells.has(`${next.row}-${next.col}`)) focusCell(next.row, next.col);
  };

  const handleKeyDown = (key: string, row: number, col: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    const cell = puzzle.cells.get(key);
    if (e.key === "ArrowRight") { e.preventDefault(); focusCell(row, col + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); focusCell(row, col - 1); }
    else if (e.key === "ArrowDown") { e.preventDefault(); focusCell(row + 1, col); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focusCell(row - 1, col); }
    else if (e.key === "Backspace") {
      if (!values[key] && cell) {
        e.preventDefault();
        const prev =
          cell.primaryDirection === "across" ? { row, col: col - 1 } : { row: row - 1, col };
        const prevKey = `${prev.row}-${prev.col}`;
        if (puzzle.cells.has(prevKey)) {
          setValues((p) => ({ ...p, [prevKey]: "" }));
          focusCell(prev.row, prev.col);
        }
      }
    }
  };

  const runCheck = () => {
    const next: Record<string, CellState> = {};
    for (const [key, cell] of puzzle.cells) {
      const typed = values[key] ?? "";
      if (!typed) next[key] = "empty";
      else next[key] = typed === cell.letter ? "correct" : "incorrect";
    }
    setResult(next);
  };

  const clearAll = () => {
    setValues({});
    setResult(null);
  };

  const total = puzzle.words.length;
  const correctWords = result
    ? puzzle.words.filter((w) => {
        for (let i = 0; i < w.answer.length; i++) {
          const r = w.direction === "across" ? w.row : w.row + i;
          const c = w.direction === "across" ? w.col + i : w.col;
          if (result[`${r}-${c}`] !== "correct") return false;
        }
        return true;
      }).length
    : 0;
  const allCorrect = result !== null && correctWords === total;

  const cellElements: React.ReactNode[] = [];
  for (let r = 0; r < puzzle.rows; r++) {
    for (let c = 0; c < puzzle.cols; c++) {
      const key = `${r}-${c}`;
      const cell = puzzle.cells.get(key);
      if (!cell) {
        cellElements.push(<div key={key} className="size-8 bg-foreground/10" />);
        continue;
      }
      const state = result?.[key];
      // Пока проверка не нажата — клетка подсвечена очень светлой заливкой
      // того же цвета, что назначен слову-владельцу (ownerNumber), чтобы
      // кроссворд выглядел «цветным» уже на старте, а не только после
      // проверки. После "Проверить" цвет корректности временно перекрывает
      // эту заливку.
      const owner = meshStyle(cell.ownerNumber - 1);
      const style =
        state === "correct"
          ? { background: "var(--mesh-sky-tint)" }
          : state === "incorrect"
            ? { background: "oklch(0.9 0.08 25)" }
            : { background: `var(${owner.tint})` };
      cellElements.push(
        <div key={key} className="relative size-8">
          {cell.number !== undefined && (
            <span
              className="pointer-events-none absolute top-0 left-0.5 text-[9px] leading-none font-bold"
              style={{ color: owner.badge }}
            >
              {cell.number}
            </span>
          )}
          <input
            // Колбэк-реф копит DOM-узлы по ключу клетки в Map — нужно для
            // программного фокуса (клик по подсказке, автопродвижение курсора).
            ref={(el) => {
              if (el) inputRefs.current.set(key, el);
              else inputRefs.current.delete(key);
            }}
            value={values[key] ?? ""}
            onChange={(e) => handleChange(key, r, c, e.target.value)}
            onKeyDown={(e) => handleKeyDown(key, r, c, e)}
            maxLength={1}
            aria-label={`${r + 1}-${c + 1}`}
            style={style}
            className="size-8 border border-border text-center text-sm font-semibold text-foreground uppercase focus:z-10 focus:outline-2 focus:outline-[var(--ring)]"
          />
        </div>,
      );
    }
  }

  const acrossWords = puzzle.words.filter((w) => w.direction === "across");
  const downWords = puzzle.words.filter((w) => w.direction === "down");

  const renderClueList = (title: string, words: typeof puzzle.words) => (
    <div>
      <div className="mb-2 text-xs leading-[1.3] font-semibold tracking-wide text-muted-foreground">{title}</div>
      <ol className="space-y-2 text-sm">
        {words.map((w) => {
          const style = meshStyle(w.number - 1);
          return (
            <li key={`${w.direction}-${w.number}`}>
              <button
                type="button"
                onClick={() => focusCell(w.row, w.col)}
                className="flex w-full items-start gap-2 rounded-xl p-1.5 text-left transition-colors hover:bg-foreground/5"
              >
                <span
                  className="flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{ background: style.badge, color: style.badgeForeground }}
                  aria-hidden
                >
                  {w.number}
                </span>
                <span>{w.clues[clueMode]}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <button type="button" onClick={onBack} className="text-sm text-muted-foreground hover:text-foreground">
        {t("backToDictionary")}
      </button>

      <div
        className="overflow-hidden rounded-3xl p-8 text-white shadow-md md:p-12"
        style={{ background: `var(${theme.gradient})` }}
      >
        <span
          className="flex size-12 items-center justify-center rounded-full"
          style={{ background: theme.badge, color: theme.badgeForeground }}
          aria-hidden
        >
          <Puzzle className="size-6" />
        </span>
        <h1 className="mt-5 text-3xl leading-[1.1] font-bold tracking-tight break-words md:text-4xl">
          {t("crosswordPageTitle")}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.6] text-white/85">{t("crosswordIntro")}</p>
        {puzzle && (
          <div className="mt-5 border-t border-white/25 pt-3">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              {t("categoryCardWordCount", { count: String(puzzle.words.length) })}
            </span>
          </div>
        )}
      </div>

      <div className="rounded-3xl bg-card p-6 shadow-sm md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">{t("crosswordHintLabel")}</span>
          <div className="flex gap-1.5" role="group">
            {CLUE_MODES.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setClueMode(mode)}
                aria-pressed={clueMode === mode}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  clueMode === mode ? "bg-primary text-primary-foreground" : "bg-foreground/5 hover:bg-foreground/10"
                }`}
              >
                {t(HINT_LABEL_KEY[mode])}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[auto_1fr]">
          <div className="overflow-x-auto">
            <div
              className="grid"
              style={{ gridTemplateColumns: `repeat(${puzzle.cols}, 2rem)`, gridAutoRows: "2rem" }}
            >
              {cellElements}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {renderClueList(t("crosswordAcross"), acrossWords)}
            {renderClueList(t("crosswordDown"), downWords)}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={runCheck}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t("crosswordCheck")}
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="rounded-full bg-foreground/5 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/10"
          >
            {t("crosswordClear")}
          </button>
        </div>

        {result && (
          <div
            className="mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
            style={
              allCorrect
                ? { background: `var(${theme.tint})`, color: theme.badge }
                : { background: "oklch(0.9 0.08 25)", color: "oklch(0.32 0.14 25)" }
            }
          >
            {allCorrect && <Sparkles className="size-4 shrink-0" aria-hidden />}
            <span>
              {allCorrect
                ? t("crosswordAllCorrect", { total: String(total) })
                : t("crosswordSomeWrong", { correct: String(correctWords), total: String(total) })}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
