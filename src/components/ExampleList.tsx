// Список примеров с переводом, если он есть в данных (раздел 6.2 PROJECT.md).

import type { Example } from "@/types";

export function ExampleList({ examples }: { examples: Example[] }) {
  if (examples.length === 0) return null;

  return (
    <ul className="space-y-2">
      {examples.map((ex, i) => (
        <li key={i} className="text-sm">
          <span>• {ex.text}</span>
          {ex.translation && (
            <div className="pl-4 text-muted-foreground">{ex.translation}</div>
          )}
        </li>
      ))}
    </ul>
  );
}
