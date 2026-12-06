// Список слов выбранной категории (клик по категории в Sidebar.tsx) —
// раздел «Категории слева», ITERATIONS.md, итерация 4. Название категории —
// это данные (колонка Tags, всегда на русском у автора таблицы), не часть
// переводимого интерфейса, поэтому не переводится, в отличие от заголовка.

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function CategoryList({
  tag,
  lemmas,
  onPick,
  onClose,
}: {
  tag: string;
  lemmas: string[];
  onPick: (lemma: string) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="mb-6 rounded-lg border p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-medium">
          {t("categoryHeading")}: {tag} ({lemmas.length})
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-muted-foreground underline hover:text-foreground"
        >
          {t("categoryClear")}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {lemmas.map((lemma) => (
          <Button key={lemma} type="button" variant="outline" size="sm" onClick={() => onPick(lemma)}>
            {lemma}
          </Button>
        ))}
      </div>
    </div>
  );
}
