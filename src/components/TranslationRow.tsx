// Строка "язык — слово — транскрипция — кнопки аудио" (раздел 6.2 PROJECT.md).
// Контент слова передаётся как ReactNode, т.к. для DE он раскрашен по частям
// (WordParts), а для RU/AM — обычный текст.

import type { ReactNode } from "react";

export function TranslationRow({
  lang,
  word,
  transcription,
  audio,
  extra,
}: {
  lang: string;
  word: ReactNode;
  transcription?: string;
  audio?: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="w-8 shrink-0 text-xs font-medium text-muted-foreground">{lang}</span>
        <span className="text-base">{word}</span>
        {transcription && (
          <span className="text-sm text-muted-foreground">{transcription}</span>
        )}
        {audio}
      </div>
      {extra && <div className="pl-10 text-sm text-muted-foreground">{extra}</div>}
    </div>
  );
}
