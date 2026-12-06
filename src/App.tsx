import { useEffect, useMemo, useState } from "react";

import { CategoryList } from "@/components/CategoryList";
import { EmptyState } from "@/components/EmptyState";
import { NotFound } from "@/components/NotFound";
import { SearchBar } from "@/components/SearchBar";
import { Sidebar } from "@/components/Sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WordCard } from "@/components/WordCard";
import { collectCategories } from "@/lib/categories";
import { loadWords } from "@/lib/data";
import { groupByLemma } from "@/lib/groupEntries";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { search as runSearch, type SearchIndex } from "@/lib/search";
import { SettingsProvider } from "@/lib/settings";
import type { WordEntry } from "@/types";

type Status =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; index: SearchIndex; entries: WordEntry[] };

function AppContent() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>({ kind: "loading" });
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [result, setResult] = useState<{ entries: WordEntry[]; suggestions: string[] } | undefined>(
    undefined,
  );
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  useEffect(() => {
    loadWords()
      .then(({ index, data }) => setStatus({ kind: "ready", index, entries: data.entries }))
      .catch((err: Error) => setStatus({ kind: "error", message: err.message }));
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (status.kind === "ready") {
      setResult(runSearch(value, status.index));
    }
  };

  const categories = useMemo(
    () => (status.kind === "ready" ? collectCategories(status.entries) : []),
    [status],
  );
  const activeCategoryWords = categories.find((c) => c.tag === categoryFilter)?.lemmas ?? [];

  const hasResults = status.kind === "ready" && result && result.entries.length > 0;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar
        showToc={Boolean(hasResults)}
        categories={categories}
        activeCategory={categoryFilter}
        onSelectCategory={(tag) => setCategoryFilter((prev) => (prev === tag ? null : tag))}
      />

      <main className="flex-1 px-4 py-8 md:px-8">
        <div className="mx-auto max-w-5xl">
          <SearchBar key={query} onSearch={handleSearch} value={query} />

          <div className="mt-6">
            {categoryFilter && (
              <CategoryList
                tag={categoryFilter}
                lemmas={activeCategoryWords}
                onPick={handleSearch}
                onClose={() => setCategoryFilter(null)}
              />
            )}

            {status.kind === "loading" && (
              <div className="space-y-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-24 w-full" />
              </div>
            )}

            {status.kind === "error" && (
              <p className="text-sm text-destructive">
                {t("loadError")} {status.message}
              </p>
            )}

            {status.kind === "ready" && !query && !categoryFilter && <EmptyState />}

            {status.kind === "ready" && query && result && result.entries.length === 0 && (
              <NotFound query={query} suggestions={result.suggestions} onPick={handleSearch} />
            )}

            {hasResults && result && (
              <div className="space-y-4">
                {groupByLemma(result.entries).map((group, i) => (
                  <WordCard key={group.key} group={group} anchors={i === 0} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <SettingsProvider>
        <TooltipProvider delay={200}>
          <AppContent />
        </TooltipProvider>
      </SettingsProvider>
    </I18nProvider>
  );
}
