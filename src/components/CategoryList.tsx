// Список слов выбранной категории (клик по категории в Sidebar.tsx) —
// раздел «Категории слева», ITERATIONS.md, итерация 4. Название категории —
// это данные (колонка Tags, всегда на русском у автора таблицы), не часть
// переводимого интерфейса как таковая, но с итерации 10 переводится на
// DE/AM по фиксированному словарю (categoryLabel), т.к. пользователь попросил
// переводить и сами конструкции, а не только заголовок.
//
// Клик по слову открывает лёгкий предпросмотр прямо под сеткой (с анимацией
// появления) — без потери места в категории; кнопка разворачивает тот же
// предпросмотр на весь экран (итерация 10, пункт 3 в запросе пользователя).
//
// Итерация 14 (правка): опциональный `tint` — светлая заливка в цвете
// градиентной карточки, с которой открыли эту категорию (App.tsx подбирает
// её через meshStyle по тому же индексу, что и сама карточка), чтобы переход
// с яркой карточки на плоский список не выглядел как смена темы. Теги слов —
// без рамки, светлая заливка вместо обводки (пункт 4 правок).

import { Maximize2, X } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { WordCard } from "@/components/WordCard";
import { categoryLabel } from "@/lib/categories";
import type { LemmaGroup } from "@/lib/groupEntries";
import { useI18n } from "@/lib/i18n";
import type { DeArticle } from "@/lib/gender";
import { GENDER_DOT_COLOR } from "@/lib/gender";
import type { CefrLevel } from "@/types";

function GenderDot({ article }: { article?: DeArticle }) {
  if (!article) return null;
  return (
    <span
      className="inline-block size-2 shrink-0 rounded-full"
      style={{ background: GENDER_DOT_COLOR[article] }}
    />
  );
}

export function CategoryList({
  tag,
  lemmas,
  articleByLemma,
  levelByLemma,
  getGroup,
  onClose,
  tint,
}: {
  tag: string;
  lemmas: string[];
  articleByLemma: Map<string, DeArticle>;
  levelByLemma: Map<string, CefrLevel>;
  getGroup: (lemma: string) => LemmaGroup | undefined;
  onClose: () => void;
  tint?: string;
}) {
  const { t, lang } = useI18n();
  const [previewLemma, setPreviewLemma] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const previewGroup = previewLemma ? getGroup(previewLemma) : undefined;

  return (
    <div
      className="mb-6 rounded-xl bg-card p-5"
      style={tint ? { background: tint } : undefined}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="text-base font-medium">
          {t("categoryHeading")}: {categoryLabel(tag, lang)} ({lemmas.length})
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-muted-foreground underline hover:text-foreground"
        >
          {t("categoryClear")}
        </button>
      </div>

      {previewGroup && (
        <div
          key={previewGroup.key}
          className="animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 mb-5 duration-200"
        >
          <div className="mb-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <Maximize2 className="size-3.5" />
              {t("previewExpand")}
            </button>
            <button
              type="button"
              onClick={() => setPreviewLemma(null)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
              {t("previewClose")}
            </button>
          </div>
          <WordCard group={previewGroup} />
        </div>
      )}

      <div className="flex max-h-96 flex-wrap gap-2 overflow-y-auto">
        {lemmas.map((lemma) => (
          <button
            key={lemma}
            type="button"
            onClick={() => setPreviewLemma((prev) => (prev === lemma ? null : lemma))}
            aria-pressed={previewLemma === lemma}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
              previewLemma === lemma
                ? "bg-primary text-primary-foreground"
                : "bg-foreground/5 hover:bg-foreground/10"
            }`}
          >
            <GenderDot article={articleByLemma.get(lemma)} />
            {lemma}
            {levelByLemma.get(lemma) && (
              <span className="text-xs font-semibold opacity-60">{levelByLemma.get(lemma)}</span>
            )}
          </button>
        ))}
      </div>

      <Dialog open={expanded} onOpenChange={setExpanded}>
        <DialogContent>
          <div className="flex items-center justify-end border-b p-2">
            <DialogClose className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
              <X className="size-4" />
            </DialogClose>
          </div>
          <div className="overflow-y-auto p-1">
            {previewGroup && <WordCard group={previewGroup} />}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
