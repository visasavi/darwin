// Поле ввода и кнопка ОК; поиск запускается по клику и по Enter (раздел 2 PROJECT.md).

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
        placeholder="Введите слово…"
        aria-label="Поиск слова"
        className="flex-1"
      />
      <Button type="button" onClick={submit}>
        ОК
      </Button>
    </div>
  );
}
