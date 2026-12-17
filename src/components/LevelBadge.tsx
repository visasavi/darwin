// Уровень слова по CEFR (колонки "CEFR (Goethe)" и "Niveau (Netzverb)").
// Итерация 20: уровень показывается у каждого слова — раньше бейдж был мелким
// и пропадал у слов без уровня. По легенде таблицы пустой уровень значит
// "нет ни в одном списке Goethe A1–B1, то есть выше B1" — так и пишем.

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useI18n } from "@/lib/i18n";
import type { Level } from "@/types";

export function LevelBadge({ level, onColor = false }: { level: Level; onColor?: boolean }) {
  const { t } = useI18n();
  const { display } = level;

  const tone = onColor
    ? "bg-white/20 text-white"
    : display
      ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
      : "bg-secondary text-secondary-foreground";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            className={`inline-flex shrink-0 cursor-help items-center rounded-full px-3 py-1 text-sm leading-[1.3] font-semibold tracking-normal whitespace-nowrap ${tone}`}
          />
        }
      >
        {display ? t("levelLabel", { level: display }) : t("levelAboveB1")}
      </TooltipTrigger>
      <TooltipContent>
        {display
          ? t("levelSourceTooltip", {
              source: display === level.goethe ? "Goethe-Zertifikat" : "Netzverb",
            })
          : t("levelAboveB1Tooltip")}
      </TooltipContent>
    </Tooltip>
  );
}
