// Детерминированный выбор «слова дня» (итерация 12, раздел «интерактивы»):
// без бэкенда, без localStorage — у всех посетителей в один день одно и то же
// слово, потому что индекс считается хэшем календарной даты, а не случайным
// числом. На следующий день дата меняется — меняется и слово.

import { dailyHash } from "@/lib/dailySeed";

export function wordOfDayIndex(total: number, date: Date = new Date()): number {
  if (total <= 0) return -1;
  return dailyHash(date) % total;
}
