// Состояние "слово не найдено" с подсказками похожих слов (раздел 3 PROJECT.md).

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { DeArticle } from "@/lib/gender";
import { GENDER_DOT_COLOR } from "@/lib/gender";
import { useI18n } from "@/lib/i18n";

export function NotFound({
  query,
  suggestions,
  articleByLemma,
  onPick,
}: {
  query: string;
  suggestions: string[];
  articleByLemma: Map<string, DeArticle>;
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
            {suggestions.map((word) => {
              const article = articleByLemma.get(word);
              return (
                <Button
                  key={word}
                  type="button"
                  variant="link"
                  className="h-auto gap-1.5 p-0"
                  onClick={() => onPick(word)}
                >
                  {article && (
                    <span
                      className="inline-block size-2 rounded-full"
                      style={{ background: GENDER_DOT_COLOR[article] }}
                    />
                  )}
                  {word}
                </Button>
              );
            })}
          </div>
        </AlertDescription>
      )}
    </Alert>
  );
}
