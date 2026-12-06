// Сворачиваемая легенда цветов частей слова (раздел 3.2 PROJECT.md).

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useI18n } from "@/lib/i18n";

export function PartsLegend() {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  const items: { color: string; label: string }[] = [
    { color: "var(--part-der)", label: t("articleDer") },
    { color: "var(--part-die)", label: t("articleDie") },
    { color: "var(--part-das)", label: t("articleDas") },
    { color: "var(--part-plural)", label: t("pluralHint") },
    { color: "var(--part-prefix-sep)", label: t("prefixSepHint") },
    { color: "var(--part-prefix-insep)", label: t("prefixInsepHint") },
    { color: "var(--part-suffix)", label: t("suffixHint") },
  ];

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ChevronDown className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} />
        {t("legendTitle")}
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {items.map((item) => (
          <span key={item.label} className="flex items-center gap-1.5">
            <span
              className="inline-block size-2.5 rounded-full"
              style={{ background: item.color }}
            />
            {item.label}
          </span>
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}
