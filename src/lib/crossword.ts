// Кроссворд дня (итерация 16, запрос пользователя): автоматически собранный
// кроссворд, меняющийся каждый день — тот же приём, что и «слово дня»
// (детерминированный хэш календарной даты, без бэкенда и без localStorage).
// Ответы — немецкие леммы (так же, как и остальной словарь, немецкий тут —
// заучиваемый язык); подсказкой может быть армянский перевод, русский
// перевод или немецкое толкование (описание) — пользователь переключает
// режим подсказки, он общий для всех слов кроссворда.
//
// Генерация — классический жадный алгоритм сборки кроссворда: первое слово
// кладётся в центр рабочей сетки, каждое следующее ищет пересечение по
// общей букве с уже положенными словами (сначала проверяя "по горизонтали",
// затем "по вертикали" в точке пересечения), проверяя, что соседние клетки
// при этом не слипаются с чужими словами. Слова, для которых пересечения не
// нашлось, пропускаются — лишь бы собрать нужное количество слов.

import { dailyHash, mulberry32, shuffle } from "@/lib/dailySeed";
import type { LemmaGroup } from "@/lib/groupEntries";

export type ClueMode = "am" | "ru" | "de";

export const CLUE_MODES: ClueMode[] = ["am", "ru", "de"];

export type Direction = "across" | "down";

export interface CrosswordCell {
  row: number;
  col: number;
  letter: string; // правильная буква (верхний регистр)
  number?: number; // номер клетки, если тут начинается слово
  primaryDirection: Direction; // по умолчанию курсор движется в эту сторону после ввода буквы
  ownerNumber: number; // номер слова, которое первым заняло эту клетку — для цветовой раскраски (итерация 17)
}

export interface CrosswordWord {
  number: number;
  lemma: string;
  answer: string; // буквы без артикля/пробелов, верхний регистр
  direction: Direction;
  row: number;
  col: number;
  clues: Record<ClueMode, string>;
}

export interface CrosswordPuzzle {
  rows: number;
  cols: number;
  cells: Map<string, CrosswordCell>; // ключ "row-col"
  words: CrosswordWord[];
}

const MIN_LEN = 3;
const MAX_LEN = 10;
const LETTERS_ONLY = /^[A-Za-zÄÖÜäöüß]+$/;
const WORK_SIZE = 25; // рабочая сетка с запасом, после сборки обрезается по границам слов
const TARGET_WORDS = 8;
const MAX_CANDIDATES_TRIED = 80;

function cellKey(row: number, col: number): string {
  return `${row}-${col}`;
}

function normalizeAnswer(lemma: string): string {
  return lemma.toUpperCase();
}

interface Candidate {
  lemma: string;
  answer: string;
  clues: Record<ClueMode, string>;
}

function collectCandidates(groups: LemmaGroup[]): Candidate[] {
  const seen = new Set<string>();
  const out: Candidate[] = [];
  for (const group of groups) {
    const lemma = group.lemma;
    if (!LETTERS_ONLY.test(lemma) || lemma.length < MIN_LEN || lemma.length > MAX_LEN) continue;
    const answer = normalizeAnswer(lemma);
    if (seen.has(answer)) continue;
    const entry = group.meanings[0];
    if (!entry?.ru?.word || !entry?.am?.word || !entry?.description) continue;
    seen.add(answer);
    out.push({
      lemma,
      answer,
      clues: { am: entry.am.word, ru: entry.ru.word, de: entry.description },
    });
  }
  return out;
}

type WorkGrid = (string | undefined)[][];

function inBounds(grid: WorkGrid, row: number, col: number): boolean {
  return row >= 0 && row < grid.length && col >= 0 && col < grid[0].length;
}

function canPlace(grid: WorkGrid, word: string, row: number, col: number, dir: Direction, requireIntersection: boolean): boolean {
  const len = word.length;
  if (dir === "across") {
    if (col < 0 || col + len > grid[0].length || row < 0 || row >= grid.length) return false;
  } else {
    if (row < 0 || row + len > grid.length || col < 0 || col >= grid[0].length) return false;
  }

  const beforeR = dir === "across" ? row : row - 1;
  const beforeC = dir === "across" ? col - 1 : col;
  if (inBounds(grid, beforeR, beforeC) && grid[beforeR][beforeC]) return false;
  const afterR = dir === "across" ? row : row + len;
  const afterC = dir === "across" ? col + len : col;
  if (inBounds(grid, afterR, afterC) && grid[afterR][afterC]) return false;

  let hasIntersection = false;
  for (let i = 0; i < len; i++) {
    const r = dir === "across" ? row : row + i;
    const c = dir === "across" ? col + i : col;
    const existing = grid[r][c];
    if (existing) {
      if (existing !== word[i]) return false;
      hasIntersection = true;
    } else {
      const n1r = dir === "across" ? r - 1 : r;
      const n1c = dir === "across" ? c : c - 1;
      const n2r = dir === "across" ? r + 1 : r;
      const n2c = dir === "across" ? c : c + 1;
      if ((inBounds(grid, n1r, n1c) && grid[n1r][n1c]) || (inBounds(grid, n2r, n2c) && grid[n2r][n2c])) {
        return false;
      }
    }
  }
  return requireIntersection ? hasIntersection : true;
}

function placeOnGrid(grid: WorkGrid, word: string, row: number, col: number, dir: Direction): void {
  for (let i = 0; i < word.length; i++) {
    const r = dir === "across" ? row : row + i;
    const c = dir === "across" ? col + i : col;
    grid[r][c] = word[i];
  }
}

interface Placed {
  lemma: string;
  answer: string;
  clues: Record<ClueMode, string>;
  row: number;
  col: number;
  direction: Direction;
}

function findPlacement(grid: WorkGrid, word: string): { row: number; col: number; direction: Direction } | undefined {
  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[0].length; c++) {
        if (grid[r][c] !== letter) continue;
        const acrossRow = r;
        const acrossCol = c - i;
        if (canPlace(grid, word, acrossRow, acrossCol, "across", true)) {
          return { row: acrossRow, col: acrossCol, direction: "across" };
        }
        const downRow = r - i;
        const downCol = c;
        if (canPlace(grid, word, downRow, downCol, "down", true)) {
          return { row: downRow, col: downCol, direction: "down" };
        }
      }
    }
  }
  return undefined;
}

export function buildCrossword(groups: LemmaGroup[], date: Date = new Date()): CrosswordPuzzle | undefined {
  const candidates = collectCandidates(groups);
  if (candidates.length === 0) return undefined;

  const rand = mulberry32(dailyHash(date));
  const shuffled = shuffle(candidates, rand).slice(0, MAX_CANDIDATES_TRIED);

  const grid: WorkGrid = Array.from({ length: WORK_SIZE }, () => Array<string | undefined>(WORK_SIZE).fill(undefined));
  const placed: Placed[] = [];

  for (const candidate of shuffled) {
    if (placed.length >= TARGET_WORDS) break;
    if (placed.length === 0) {
      const row = Math.floor(WORK_SIZE / 2);
      const col = Math.floor((WORK_SIZE - candidate.answer.length) / 2);
      placeOnGrid(grid, candidate.answer, row, col, "across");
      placed.push({ ...candidate, row, col, direction: "across" });
      continue;
    }
    const placement = findPlacement(grid, candidate.answer);
    if (!placement) continue;
    placeOnGrid(grid, candidate.answer, placement.row, placement.col, placement.direction);
    placed.push({ ...candidate, ...placement });
  }

  if (placed.length < 3) return undefined;

  let minRow = Infinity;
  let maxRow = -Infinity;
  let minCol = Infinity;
  let maxCol = -Infinity;
  for (const w of placed) {
    const endRow = w.direction === "down" ? w.row + w.answer.length - 1 : w.row;
    const endCol = w.direction === "across" ? w.col + w.answer.length - 1 : w.col;
    minRow = Math.min(minRow, w.row);
    maxRow = Math.max(maxRow, endRow);
    minCol = Math.min(minCol, w.col);
    maxCol = Math.max(maxCol, endCol);
  }

  const rows = maxRow - minRow + 1;
  const cols = maxCol - minCol + 1;

  const startPoints = new Map<string, number>();
  const sortedStarts = placed
    .map((w) => ({ row: w.row - minRow, col: w.col - minCol }))
    .filter((p, i, arr) => arr.findIndex((q) => q.row === p.row && q.col === p.col) === i)
    .sort((a, b) => (a.row - b.row) || (a.col - b.col));
  sortedStarts.forEach((p, i) => startPoints.set(cellKey(p.row, p.col), i + 1));

  const cells = new Map<string, CrosswordCell>();
  const words: CrosswordWord[] = [];

  for (const w of placed) {
    const row = w.row - minRow;
    const col = w.col - minCol;
    const number = startPoints.get(cellKey(row, col));
    if (number === undefined) continue; // не должно происходить, но типобезопасности ради
    words.push({
      number,
      lemma: w.lemma,
      answer: w.answer,
      direction: w.direction,
      row,
      col,
      clues: w.clues,
    });

    for (let i = 0; i < w.answer.length; i++) {
      const r = w.direction === "across" ? row : row + i;
      const c = w.direction === "across" ? col + i : col;
      const key = cellKey(r, c);
      const existing = cells.get(key);
      if (existing) {
        // пересечение: оставляем направление первого слова, прошедшего через
        // эту клетку, как "основное" для автопродвижения курсора
        continue;
      }
      cells.set(key, {
        row: r,
        col: c,
        letter: w.answer[i],
        number: startPoints.get(key),
        primaryDirection: w.direction,
        ownerNumber: number,
      });
    }
  }

  words.sort((a, b) => a.number - b.number || (a.direction === b.direction ? 0 : a.direction === "across" ? -1 : 1));

  return { rows, cols, cells, words };
}
