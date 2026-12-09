// Общий детерминированный хэш календарной даты (итерация 12 — «слово дня»,
// итерация 16 — кроссворд дня). Один день = один и тот же хэш у всех
// посетителей, без бэкенда и без localStorage; на следующий день хэш другой.
// Вынесено из wordOfDay.ts, чтобы кроссворд мог взять тот же хэш как seed для
// псевдослучайной перетасовки слов (mulberry32), а не только как индекс.

export function dailyHash(date: Date = new Date()): number {
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return hash;
}

// Лёгкий детерминированный PRNG (mulberry32) — достаточно для перетасовки
// кандидатов слов кроссворда, криптостойкость не нужна.
export function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], rand: () => number): T[] {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
