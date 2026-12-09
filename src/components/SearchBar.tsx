// Поле ввода и кнопка ОК; поиск запускается по клику и по Enter (раздел 2 PROJECT.md).
// Итерация 18: увеличено по просьбе пользователя — это главное действие на
// сайте (ввод слова), оно должно сразу бросаться в глаза, а не теряться
// среди остального UI в стандартном компактном размере shadcn.

import { Search } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";

// Родитель может задать стартовый текст через `value` (клик по подсказке "не найдено")
// и принудительно пересоздать поле с новым значением, передав `key={value}` при рендере —
// это проще и надёжнее эффекта, синхронизирующего состояние с пропсом.
export function SearchBar({
  onSearch,
  value,
}: {
  onSearch: (query: string) => void;
  value?: string;
}) {
  const [query, setQuery] = useState(value ?? "");
  const { t } = useI18n();

  const submit = () => {
    const trimmed = query.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <div className="flex gap-3">
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchAriaLabel")}
          className="h-14 rounded-2xl pr-4 pl-12 text-lg md:h-16 md:text-xl"
        />
      </div>
      <Button
        type="button"
        onClick={submit}
        className="h-14 rounded-2xl px-6 text-base font-semibold md:h-16 md:px-8 md:text-lg"
      >
        {t("searchButton")}
      </Button>
    </div>
  );
}
