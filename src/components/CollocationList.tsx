// Коллокации (раздел 3.1 PROJECT.md): раньше — граф с партнёрами вокруг
// слова, текст фразы открывался по клику во всплывающем окне. С итерации 10
// (пункт 9 в запросе пользователя: "сделай так, чтобы изначально все
// коллокации видны были") — все коллокации показаны сразу, разноцветными,
// но неброскими карточками, без скрытия текста за попапом.
// Фильтр по части речи остаётся — полезен, когда коллокаций много.

import { useState } from "react";

import { PosFilter } from "@/components/PosFilter";
import { useI18n } from "@/lib/i18n";
import type { Collocation, PartOfSpeech } from "@/types";

// Нейтральные неброские фоны по части речи партнёра — отдельная палитра от
// цветов частей слова (der/die/das и т.п.), чтобы роли не путались.
const POS_STYLE: Record<PartOfSpeech, { bg: string; fg: string }> = {
  noun: { bg: "var(--colloc-noun-bg)", fg: "var(--colloc-noun-fg)" },
  verb: { bg: "var(--colloc-verb-bg)", fg: "var(--colloc-verb-fg)" },
  adj: { bg: "var(--colloc-adj-bg)", fg: "var(--colloc-adj-fg)" },
  adv: { bg: "var(--colloc-adv-bg)", fg: "var(--colloc-adv-fg)" },
  other: { bg: "var(--colloc-other-bg)", fg: "var(--colloc-other-fg)" },
};

function usePosLabel(): Record<PartOfSpeech, string> {
  const { t } = useI18n();
  return {
    noun: t("posFilterNoun"),
    verb: t("posFilterVerb"),
    adj: t("posFilterAdj"),
    adv: t("posFilterAdv"),
    other: t("posOther"),
  };
}

function CollocationCard({ c }: { c: Collocation }) {
  const style = POS_STYLE[c.partnerPos];
  return (
    <div
      className="rounded-lg p-2.5 text-sm"
      style={{ background: style.bg, color: style.fg }}
    >
      <span className="font-semibold">{c.partner}</span>
      <div>{c.text}</div>
      {c.translation && <div className="opacity-70">{c.translation}</div>}
    </div>
  );
}

export function CollocationList({ collocations }: { collocations: Collocation[] }) {
  const posLabel = usePosLabel();
  const [filter, setFilter] = useState<PartOfSpeech | "all">("all");

  if (collocations.length === 0) return null;

  const available = new Set(collocations.map((c) => c.partnerPos));
  const filtered =
    filter === "all" ? collocations : collocations.filter((c) => c.partnerPos === filter);

  return (
    <div className="space-y-3">
      <PosFilter value={filter} onChange={setFilter} available={available} />

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {filtered.map((c, i) => (
          <CollocationCard key={i} c={c} />
        ))}
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {Array.from(available).map((pos) => (
          <span key={pos} className="flex items-center gap-1.5">
            <span
              className="inline-block size-2.5 rounded-full"
              style={{ background: POS_STYLE[pos].fg }}
            />
            {posLabel[pos]}
          </span>
        ))}
      </div>
    </div>
  );
}
