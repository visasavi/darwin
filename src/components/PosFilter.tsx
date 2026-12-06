// Фильтр по части речи над графом коллокаций (раздел 3.1 PROJECT.md).

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { PartOfSpeech } from "@/types";

export function PosFilter({
  value,
  onChange,
  available,
}: {
  value: PartOfSpeech | "all";
  onChange: (value: PartOfSpeech | "all") => void;
  available: Set<PartOfSpeech>;
}) {
  const { t } = useI18n();

  const allOptions: { value: PartOfSpeech | "all"; label: string }[] = [
    { value: "all", label: t("posFilterAll") },
    { value: "noun", label: t("posFilterNoun") },
    { value: "verb", label: t("posFilterVerb") },
    { value: "adj", label: t("posFilterAdj") },
    { value: "adv", label: t("posFilterAdv") },
  ];
  const options = allOptions.filter((o) => o.value === "all" || available.has(o.value));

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
