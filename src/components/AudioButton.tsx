// Кнопка 🔊: проигрывает произношение (раздел 7 PROJECT.md). Пока нет
// готовых mp3 (нет ключа TTS, см. ITERATIONS.md) — всегда использует голос
// браузера как запасной вариант.

import { useState } from "react";
import { Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { playWord } from "@/lib/audio";
import { useI18n } from "@/lib/i18n";
import type { Lang, WordEntry } from "@/types";

export function AudioButton({
  entry,
  lang,
  label,
}: {
  entry: WordEntry;
  lang: Lang;
  label?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const { t } = useI18n();

  const handleClick = () => {
    setPlaying(true);
    playWord(entry, lang, () => setPlaying(false));
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size={label ? "sm" : "icon"}
      onClick={handleClick}
      aria-label={label ? t("listenLangLabel", { lang: label }) : t("listenLabel")}
      className="text-muted-foreground"
    >
      <Volume2 className={playing ? "animate-pulse" : undefined} />
      {label}
    </Button>
  );
}
