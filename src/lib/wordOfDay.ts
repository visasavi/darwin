// Детерминированный выбор «слова дня» (итерация 12, раздел «интерактивы»):
// без бэкенда, без localStorage — у всех посетителей в один день одно и то же
// слово, потому что индекс считается хэшем календарной даты, а не случайным
// числом. На следующий день дата меняется — меняется и слово.

export function wordOfDayIndex(total: number, date: Date = new Date()): number {
  if (total <= 0) return -1;
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return hash % total;
}
