// Пустое состояние до первого поиска (раздел 3 PROJECT.md).

import { useI18n } from "@/lib/i18n";

export function EmptyState() {
  const { t } = useI18n();
  return <div className="py-16 text-center text-muted-foreground">{t("emptyState")}</div>;
}
