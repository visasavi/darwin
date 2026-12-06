// Фильтр по части речи над графом коллокаций (раздел 3.1 PROJECT.md).

import { Button } from "@/components/ui/button";
import type { PartOfSpeech } from "@/types";

const OPTIONS: { value: PartOfSpeech | "all"; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "noun", label: "сущ." },
  { value: "verb", label: "глаг." },
  { value: "adj", label: "прил." },
  { value: "adv", label: "нареч." },
];

export function PosFilter({
  value,
  onChange,
  available,
}: {
  value: PartOfSpeech | "all";
  onChange: (value: PartOfSpeech | "all") => void;
  available: Set<PartOfSpeech>;
}) {
  const options = OPTIONS.filter((o) => o.value === "all" || available.has(o.value));
  if (options.length <= 2) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <Button
          key={o.value}
          type="button"
          size="sm"
          variant={value === o.value ? "secondary" : "ghost"}
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
        >
          {o.label}
        </Button>
      ))}
    </div>
  );
}
