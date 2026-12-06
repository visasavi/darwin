// Слово, раскрашенное по частям (раздел 3.2 PROJECT.md): артикль, приставка,
// окончание мн. ч. — фиксированными цветами из CSS-переменных темы.

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useI18n } from "@/lib/i18n";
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

function colorFor(part: WordPart): string | undefined {
  if (part.kind === "article" && part.gender) return GENDER_COLOR[part.gender];
  return COLOR_VAR[part.kind];
}

export function WordParts({ parts, className }: { parts: WordPart[]; className?: string }) {
  const { t } = useI18n();

  const hint = (part: WordPart): string => {
    if (part.kind === "article") {
      return part.gender === "der"
        ? t("articleDer")
        : part.gender === "die"
          ? t("articleDie")
          : t("articleDas");
    }
    if (part.kind === "plural") return t("pluralHint");
    if (part.kind === "prefix-sep") return t("prefixSepHint");
    if (part.kind === "prefix-insep") return t("prefixInsepHint");
    if (part.kind === "suffix") return t("suffixHint");
    return t("rootHint");
  };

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
            <TooltipContent>{hint(part)}</TooltipContent>
          </Tooltip>
        );
      })}
    </span>
  );
}
