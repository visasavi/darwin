// Слово, раскрашенное по частям (раздел 3.2 PROJECT.md): артикль, приставка,
// окончание мн. ч. — фиксированными цветами из CSS-переменных темы.

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { WordPart } from "@/types";

const COLOR_VAR: Record<WordPart["kind"], string | undefined> = {
  article: undefined, // цвет зависит от рода, см. GENDER_COLOR
  plural: "var(--part-plural)",
  "prefix-sep": "var(--part-prefix-sep)",
  "prefix-insep": "var(--part-prefix-insep)",
  root: undefined,
  suffix: "var(--part-suffix)",
};

const GENDER_COLOR: Record<"der" | "die" | "das", string> = {
  der: "var(--part-der)",
  die: "var(--part-die)",
  das: "var(--part-das)",
};

const HINT: Record<WordPart["kind"], (part: WordPart) => string> = {
  article: (p) =>
    p.gender === "der"
      ? "der: мужской род"
      : p.gender === "die"
        ? "die: женский род"
        : "das: средний род",
  plural: () => "форма множественного числа",
  "prefix-sep": () => "отделяемая приставка",
  "prefix-insep": () => "неотделяемая приставка",
  root: () => "корень",
  suffix: () => "суффикс / окончание",
};

function colorFor(part: WordPart): string | undefined {
  if (part.kind === "article" && part.gender) return GENDER_COLOR[part.gender];
  return COLOR_VAR[part.kind];
}

export function WordParts({ parts, className }: { parts: WordPart[]; className?: string }) {
  return (
    <span className={className}>
      {parts.map((part, i) => {
        const color = colorFor(part);
        const text = part.kind === "article" ? `${part.text} ` : part.text;
        if (!color) return <span key={i}>{text}</span>;
        return (
          <Tooltip key={i}>
            <TooltipTrigger
              render={<span style={{ color }} className="cursor-help font-medium" />}
            >
              {text}
            </TooltipTrigger>
            <TooltipContent>{HINT[part.kind](part)}</TooltipContent>
          </Tooltip>
        );
      })}
    </span>
  );
}
