// Нормализация строки поискового запроса (раздел 6.2 PROJECT.md).
// Языки приложения — DE/RU/AM, поэтому учитываем немецкий артикль,
// немецкий ß и диакритику всех трёх алфавитов (латиница/кириллица/армянский).

const LEADING_ARTICLE = /^(der|die|das)\s+/i;

export function normalize(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(LEADING_ARTICLE, "")
    .replace(/ё/g, "е")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // диакритика (ударения и т.п.); умлауты в немецком — отдельные буквы, не трогаем
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .trim();
}
