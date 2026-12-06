import { useEffect, useState } from "react";

import { EmptyState } from "@/components/EmptyState";
import { NotFound } from "@/components/NotFound";
import { SearchBar } from "@/components/SearchBar";
import { Skeleton } from "@/components/ui/skeleton";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WordCard } from "@/components/WordCard";
import { loadWords } from "@/lib/data";
import { search as runSearch, type SearchIndex } from "@/lib/search";
import type { WordEntry } from "@/types";

type Status =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; index: SearchIndex };

export default function App() {
  const [status, setStatus] = useState<Status>({ kind: "loading" });
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [result, setResult] = useState<{ entries: WordEntry[]; suggestions: string[] } | undefined>(
    undefined,
  );

  useEffect(() => {
    loadWords()
      .then(({ index }) => setStatus({ kind: "ready", index }))
      .catch((err: Error) => setStatus({ kind: "error", message: err.message }));
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (status.kind === "ready") {
      setResult(runSearch(value, status.index));
    }
  };

  return (
    <TooltipProvider delay={200}>
      <div className="mx-auto max-w-2xl px-4 py-8">
        <SearchBar key={query} onSearch={handleSearch} value={query} />

        <div className="mt-6">
          {status.kind === "loading" && (
            <div className="space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-24 w-full" />
            </div>
          )}

          {status.kind === "error" && (
            <p className="text-sm text-destructive">Ошибка загрузки словаря: {status.message}</p>
          )}

          {status.kind === "ready" && !query && <EmptyState />}

          {status.kind === "ready" && query && result && result.entries.length === 0 && (
            <NotFound query={query} suggestions={result.suggestions} onPick={handleSearch} />
          )}

          {status.kind === "ready" && result && result.entries.length > 0 && (
            <div className="space-y-4">
              {result.entries.map((entry) => (
                <WordCard key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
