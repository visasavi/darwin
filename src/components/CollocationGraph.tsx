// Граф коллокаций (раздел 3.1 PROJECT.md): слово в центре, партнёры вокруг,
// фильтр по части речи, тап/наведение показывает фразу с переводом.
// На узких экранах переключается на список, сгруппированный по части речи.

import { useEffect, useRef, useState } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { PosFilter } from "@/components/PosFilter";
import { layout } from "@/lib/graphLayout";
import { useI18n } from "@/lib/i18n";
import type { Collocation, PartOfSpeech } from "@/types";

// Цвета узлов графа намеренно отличаются от оттенков, занятых цветами частей слова
// (раздел 3.2: синий/красный/зелёный — артикли, оранжевый — мн. ч., фиолетовый —
// приставки, бирюзовый — суффиксы), чтобы роли не путались между собой.
const POS_COLOR: Record<PartOfSpeech, string> = {
  noun: "oklch(0.55 0.15 105)",
  verb: "oklch(0.55 0.18 225)",
  adj: "oklch(0.6 0.18 340)",
  adv: "oklch(0.55 0 0)",
  other: "oklch(0.7 0 0)",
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

const MAX_VISIBLE = 12;
const SIZE = { width: 340, height: 300 };
const NARROW_THRESHOLD = 300;

function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function CollocationDetails({ c }: { c: Collocation }) {
  return (
    <div className="space-y-1 text-sm">
      <div>{c.text}</div>
      {c.translation && <div className="text-muted-foreground">{c.translation}</div>}
    </div>
  );
}

function GraphLegend({ available }: { available: Set<PartOfSpeech> }) {
  const posLabel = usePosLabel();
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
      {Array.from(available).map((pos) => (
        <span key={pos} className="flex items-center gap-1.5">
          <span
            className="inline-block size-2.5 rounded-full border-2"
            style={{ borderColor: POS_COLOR[pos] }}
          />
          {posLabel[pos]}
        </span>
      ))}
    </div>
  );
}

function GroupedList({ collocations }: { collocations: Collocation[] }) {
  const posLabel = usePosLabel();
  const groups = new Map<PartOfSpeech, Collocation[]>();
  for (const c of collocations) {
    const list = groups.get(c.partnerPos);
    if (list) list.push(c);
    else groups.set(c.partnerPos, [c]);
  }

  return (
    <div className="space-y-3">
      {Array.from(groups.entries()).map(([pos, items]) => (
        <div key={pos}>
          <div className="text-xs font-medium text-muted-foreground">{posLabel[pos]}</div>
          <ul className="space-y-1">
            {items.map((c, i) => (
              <li key={i} className="text-sm">
                <span className="font-medium">{c.partner}</span> — {c.text}
                {c.translation && <div className="text-muted-foreground">{c.translation}</div>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CollocationGraph({
  word,
  collocations,
}: {
  word: string;
  collocations: Collocation[];
}) {
  const [filter, setFilter] = useState<PartOfSpeech | "all">("all");
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      setNarrow(width > 0 && width < NARROW_THRESHOLD);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (collocations.length === 0) return null;

  const available = new Set(collocations.map((c) => c.partnerPos));
  const filtered =
    filter === "all" ? collocations : collocations.filter((c) => c.partnerPos === filter);
  const visible = showAll ? filtered : filtered.slice(0, MAX_VISIBLE);
  const hasMore = filtered.length > visible.length;

  const points = layout(visible, SIZE);
  const cx = SIZE.width / 2;
  const cy = SIZE.height / 2;

  return (
    <div ref={containerRef} className="space-y-3">
      <PosFilter
        value={filter}
        onChange={(v) => {
          setFilter(v);
          setShowAll(false);
        }}
        available={available}
      />

      {narrow ? (
        <GroupedList collocations={visible} />
      ) : (
        <svg viewBox={`0 0 ${SIZE.width} ${SIZE.height}`} className="mx-auto w-full max-w-sm">
          {points.map((p, i) => (
            <line
              key={`line-${i}`}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="var(--border)"
              strokeWidth={1}
            />
          ))}

          <g>
            <circle cx={cx} cy={cy} r={30} fill="var(--primary)" />
            <text
              x={cx}
              y={cy}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={11}
              fill="var(--primary-foreground)"
            >
              {truncate(word, 9)}
            </text>
          </g>

          {visible.map((c, i) => {
            const p = points[i];
            return (
              <Popover key={i}>
                <PopoverTrigger
                  nativeButton={false}
                  render={
                    <g transform={`translate(${p.x}, ${p.y})`} className="cursor-pointer outline-none" />
                  }
                >
                  <circle
                    r={19}
                    fill="var(--card)"
                    stroke={POS_COLOR[c.partnerPos]}
                    strokeWidth={2}
                  />
                  <text textAnchor="middle" dominantBaseline="middle" fontSize={10}>
                    {truncate(c.partner, 8)}
                  </text>
                </PopoverTrigger>
                <PopoverContent className="w-auto max-w-xs">
                  <CollocationDetails c={c} />
                </PopoverContent>
              </Popover>
            );
          })}
        </svg>
      )}

      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-sm text-muted-foreground underline hover:text-foreground"
        >
          {t("moreButton", { n: String(filtered.length - visible.length) })}
        </button>
      )}

      <GraphLegend available={available} />
    </div>
  );
}
