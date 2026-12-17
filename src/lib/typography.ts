// Склейка «висячих» предлогов и союзов (итерация 14, пункт 2 из правок
// пользователя: "следить, чтобы не было висячих предлогов"). Короткие
// служебные слова (1–3 буквы — предлоги/союзы/частицы RU, короткие предлоги
// DE: in, zu, an...) не должны оставаться одни в конце строки при переносе.
// Заменяем пробел после такого слова на неразрывный, чтобы оно "держалось"
// за следующее слово. Эвристика намеренно не разбирает язык отдельно: везде
// короткие служебные слова короче 4 букв, этого достаточно.
const NBSP = " ";

export function glueOrphans(text: string): string {
  return text.replace(
    /(^|[\s(—–-])(\p{L}{1,3})\x20(?=\S)/gu,
    (_, pre: string, word: string) => `${pre}${word}${NBSP}`,
  );
}

// Размер шрифта, при котором самое длинное слово строки целиком помещается в
// ширину контейнера (итерация 20: "слова должны переноситься полностью").
// Родитель должен быть size-контейнером (класс @container). `unbroken` — не
// разбивать и по дефису ("Deutsch-armenisch-russisches" = одно слово).
// Неразрывный пробел от glueOrphans тоже держит слова вместе, поэтому делим
// только по обычному пробелу. Ширина буквы — оценка сверху для жирного
// начертания; армянские буквы (и их запасной шрифт) заметно шире.
const wordWidthEm = (word: string) =>
  [...word].reduce(
    (sum, char) => sum + (/\p{Script=Armenian}/u.test(char) ? 0.78 : /\p{Script=Cyrillic}/u.test(char) ? 0.7 : 0.63),
    0,
  );

export function fitWord(text: string, maxRem: number, unbroken = false): string {
  const words = text.split(unbroken ? / +/ : / +|(?<=-)/);
  const widest = Math.max(...words.map(wordWidthEm));
  return `min(${maxRem}rem, calc(100cqi / ${widest.toFixed(2)}))`;
}
