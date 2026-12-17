// Управление глагола: падежи — цветными метками, предлоги — полужирным.

import { governmentText, parseGovernment, type CaseName } from "@/lib/government";
import { useI18n } from "@/lib/i18n";
import type { WordEntry } from "@/types";

const CASE_COLOR: Record<CaseName, string> = {
  Akk: "var(--accent-description)",
  Dat: "var(--accent-translations)",
  Gen: "var(--accent-collocations)",
  Nom: "var(--accent-extra)",
};

export function Government({ entry }: { entry: WordEntry }) {
  const { t } = useI18n();
  const text = governmentText(entry);
  if (!text) return null;

  const caseTitle: Record<CaseName, string> = {
    Akk: t("caseAkk"),
    Dat: t("caseDat"),
    Gen: t("caseGen"),
    Nom: t("caseNom"),
  };

  return (
    <div className="pl-3 text-sm leading-[1.6]">
      <span className="text-muted-foreground">{t("governmentLabel")} </span>
      <span lang="de">
        {parseGovernment(text).map((part, i) => {
          if (part.kind === "case") {
            const name = part.text as CaseName;
            return (
              <abbr
                key={i}
                title={caseTitle[name]}
                className="rounded px-1.5 py-0.5 text-xs font-semibold text-background no-underline"
                style={{ background: CASE_COLOR[name] }}
              >
                {name}
              </abbr>
            );
          }
          return part.kind === "prep" ? <strong key={i}>{part.text}</strong> : part.text;
        })}
      </span>
    </div>
  );
}
