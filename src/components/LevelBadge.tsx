// Бейдж уровня CEFR. Если уровня нет ни по Goethe, ни по Netzverb — не рендерится
// (правило "пустой блок не показывается", раздел 3 PROJECT.md): примерно 65%
// слов этого тематического словаря выше B1 и не входят ни в один список уровней.

import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useI18n } from "@/lib/i18n";
import type { Level } from "@/types";

export function LevelBadge({ level }: { level: Level }) {
  const { t } = useI18n();
  if (!level.display) return null;

  const source = level.display === level.goethe ? "Goethe-Zertifikat" : "Netzverb";

  return (
    <Tooltip>
      <TooltipTrigger render={<Badge variant="secondary" className="cursor-help" />}>
        {level.display}
      </TooltipTrigger>
      <TooltipContent>{t("levelSourceTooltip", { source })}</TooltipContent>
    </Tooltip>
  );
}
