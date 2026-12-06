// Состояние "слово не найдено" с подсказками похожих слов (раздел 3 PROJECT.md).

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function NotFound({
  query,
  suggestions,
  onPick,
}: {
  query: string;
  suggestions: string[];
  onPick: (word: string) => void;
}) {
  const { t } = useI18n();
  return (
    <Alert>
      <AlertTitle>{t("notFoundTitle", { query })}</AlertTitle>
      {suggestions.length > 0 && (
        <AlertDescription>
          <div className="mb-1">{t("notFoundSuggestions")}</div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((word) => (
              <Button
                key={word}
                type="button"
                variant="link"
                className="h-auto p-0"
                onClick={() => onPick(word)}
              >
                {word}
              </Button>
            ))}
          </div>
        </AlertDescription>
      )}
    </Alert>
  );
}
