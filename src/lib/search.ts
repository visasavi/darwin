// Поисковый индекс и поиск с подсказками (раздел 6.2–6.3 PROJECT.md).

import { normalize } from "@/lib/normalize";
import type { WordEntry } from "@/types";

export interface SearchIndex {
  /** нормализованная форма → id записей (омонимы дают несколько id) */
  byForm: Map<string, string[]>;
  byId: Map<string, WordEntry>;
}

export function buildIndex(entries: WordEntry[]): SearchIndex {
  const byForm = new Map<string, string[]>();
  const byId = new Map<string, WordEntry>();

  const add = (form: string | undefined, id: string) => {
    if (!form) return;
    const key = normalize(form);
    if (!key) return;
    const list = byForm.get(key);
    if (list) {
      if (!list.includes(id)) list.push(id);
    } else {
      byForm.set(key, [id]);
    }
  };

  for (const entry of entries) {
    byId.set(entry.id, entry);
    add(entry.de.word, entry.id);
    add(entry.lemma, entry.id);
    add(entry.ru.word, entry.id);
    add(entry.am.word, entry.id);
  }

  return { byForm, byId };
}

export interface SearchResult {
  entries: WordEntry[];
  suggestions: string[];
}

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[a.length][b.length];
}

const MAX_SUGGESTIONS = 5;
const MAX_SUGGESTION_DISTANCE = 2;

export function search(query: string, index: SearchIndex): SearchResult {
  const key = normalize(query);
  if (!key) return { entries: [], suggestions: [] };

  const ids = index.byForm.get(key);
  if (ids && ids.length > 0) {
    const entries = ids
      .map((id) => index.byId.get(id))
      .filter((e): e is WordEntry => Boolean(e));
    return { entries, suggestions: [] };
  }

  const distances: { form: string; distance: number }[] = [];
  for (const form of index.byForm.keys()) {
    const distance = levenshtein(key, form);
    if (distance <= MAX_SUGGESTION_DISTANCE) {
      distances.push({ form, distance });
    }
  }
  distances.sort((a, b) => a.distance - b.distance || a.form.localeCompare(b.form));

  const suggestions: string[] = [];
  const seenWords = new Set<string>();
  for (const { form } of distances) {
    const ids = index.byForm.get(form);
    if (!ids) continue;
    for (const id of ids) {
      const entry = index.byId.get(id);
      if (!entry) continue;
      const label = entry.de.word;
      if (seenWords.has(label)) continue;
      seenWords.add(label);
      suggestions.push(label);
      if (suggestions.length >= MAX_SUGGESTIONS) break;
    }
    if (suggestions.length >= MAX_SUGGESTIONS) break;
  }

  return { entries: [], suggestions };
}
