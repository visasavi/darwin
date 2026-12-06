// Поле ввода и кнопка ОК; поиск запускается по клику и по Enter (раздел 2 PROJECT.md).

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
    <div className="flex gap-2">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit();
        }}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchAriaLabel")}
        className="flex-1"
      />
      <Button type="button" onClick={submit}>
        {t("searchButton")}
      </Button>
    </div>
  );
}
