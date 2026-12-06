// Сворачиваемая легенда цветов частей слова (раздел 3.2 PROJECT.md).

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const ITEMS: { color: string; label: string }[] = [
  { color: "var(--part-der)", label: "der — мужской род" },
  { color: "var(--part-die)", label: "die — женский род" },
  { color: "var(--part-das)", label: "das — средний род" },
  { color: "var(--part-plural)", label: "множественное число" },
  { color: "var(--part-prefix-sep)", label: "отделяемая приставка" },
  { color: "var(--part-prefix-insep)", label: "неотделяемая приставка" },
  { color: "var(--part-suffix)", label: "суффикс / окончание" },
];

export function PartsLegend() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ChevronDown className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} />
        Цвета частей слова
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {ITEMS.map((item) => (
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
