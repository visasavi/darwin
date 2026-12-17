import { useEffect, useMemo, useState } from "react";

import { CategoryCards } from "@/components/CategoryCards";
import { CategoryList } from "@/components/CategoryList";
import { CrosswordPage } from "@/components/CrosswordPage";
import { Hero } from "@/components/Hero";
import { MethodsPage } from "@/components/MethodsPage";
import { NotFound } from "@/components/NotFound";
import { SearchBar } from "@/components/SearchBar";
import { Sidebar } from "@/components/Sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WordCard } from "@/components/WordCard";
import { WordOfDay } from "@/components/WordOfDay";
import { collectCategories } from "@/lib/categories";
import { loadWords } from "@/lib/data";
import type { DeArticle } from "@/lib/gender";
import { groupByLemma } from "@/lib/groupEntries";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { meshStyle } from "@/lib/meshGradients";
import { search as runSearch, type SearchIndex } from "@/lib/search";
import { SettingsProvider } from "@/lib/settings";
import { wordOfDayIndex } from "@/lib/wordOfDay";
import type { CefrLevel, WordEntry } from "@/types";

type Status =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; index: SearchIndex; entries: WordEntry[] };

type Page = "dictionary" | "methods" | "crossword";

function readPageFromHash(): Page {
  if (window.location.hash === "#methods") return "methods";
  if (window.location.hash === "#crossword") return "crossword";
  return "dictionary";
}

function AppContent() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>({ kind: "loading" });
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [result, setResult] = useState<{ entries: WordEntry[]; suggestions: string[] } | undefined>(
    undefined,
  );
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [page, setPage] = useState<Page>(readPageFromHash);

  useEffect(() => {
    const onHashChange = () => setPage(readPageFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const openMethods = () => {
    window.location.hash = "methods";
    setPage("methods");
  };
  const openCrossword = () => {
    window.location.hash = "crossword";
    setPage("crossword");
  };
  const closeMethods = () => {
    window.location.hash = "";
    setPage("dictionary");
  };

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
  const activeCategoryIndex = categories.findIndex((c) => c.tag === categoryFilter);
  const activeCategoryTint =
    activeCategoryIndex >= 0 ? `var(${meshStyle(activeCategoryIndex).tint})` : undefined;

  // Полная группировка по лемме (весь словарь, не только текущий результат
  // поиска) — нужна для предпросмотра слова из списка категории и для
  // цветовой подсказки рода в списках (итерация 10, пункты 3 и 5).
  const allGroups = useMemo(
    () => (status.kind === "ready" ? groupByLemma(status.entries) : []),
    [status],
  );
  const groupByLemmaMap = useMemo(() => new Map(allGroups.map((g) => [g.lemma, g])), [allGroups]);
  const articleByLemma = useMemo(() => {
    const map = new Map<string, DeArticle>();
    if (status.kind === "ready") {
      for (const entry of status.entries) {
        if (entry.de.article && !map.has(entry.lemma)) map.set(entry.lemma, entry.de.article);
      }
    }
    return map;
  }, [status]);

  const levelByLemma = useMemo(() => {
    const map = new Map<string, CefrLevel>();
    if (status.kind === "ready") {
      for (const entry of status.entries) {
        if (entry.level.display) map.set(entry.lemma, entry.level.display);
      }
    }
    return map;
  }, [status]);

  const wordOfDayGroup = useMemo(() => {
    if (allGroups.length === 0) return undefined;
    return allGroups[wordOfDayIndex(allGroups.length)];
  }, [allGroups]);

  const hasResults = status.kind === "ready" && result && result.entries.length > 0;

  const goHome = () => {
    setQuery("");
    setResult(undefined);
    setCategoryFilter(null);
    closeMethods();
  };

  if (page === "methods") {
    return <MethodsPage onBack={closeMethods} />;
  }

  if (page === "crossword") {
    return <CrosswordPage groups={allGroups} onBack={closeMethods} />;
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar
        wordCount={allGroups.length}
        meaningCount={status.kind === "ready" ? status.entries.length : 0}
        onHome={goHome}
        onOpenMethods={openMethods}
        onOpenCrossword={openCrossword}
      />

      <main className="flex-1 px-4 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SearchBar key={query} onSearch={handleSearch} value={query} />

          <div className="mt-6">
            {categoryFilter && (
              <CategoryList
                tag={categoryFilter}
                lemmas={activeCategoryWords}
                articleByLemma={articleByLemma}
                levelByLemma={levelByLemma}
                getGroup={(lemma) => groupByLemmaMap.get(lemma)}
                onClose={() => setCategoryFilter(null)}
                tint={activeCategoryTint}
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

            {status.kind === "ready" && !query && !categoryFilter && (
              <>
                <div className="space-y-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:space-y-0">
                  <Hero
                    wordCount={allGroups.length}
                    meaningCount={status.entries.length}
                    onOpenMethods={openMethods}
                  />
                  {wordOfDayGroup && <WordOfDay group={wordOfDayGroup} onOpen={handleSearch} />}
                </div>
                <CategoryCards
                  categories={categories}
                  onSelect={(tag) => setCategoryFilter((prev) => (prev === tag ? null : tag))}
                />
              </>
            )}

            {status.kind === "ready" && query && result && result.entries.length === 0 && (
              <NotFound
                query={query}
                suggestions={result.suggestions}
                articleByLemma={articleByLemma}
                onPick={handleSearch}
              />
            )}

            {hasResults && result && (
              <div className="space-y-5">
                {groupByLemma(result.entries).map((group) => (
                  <WordCard key={group.key} group={group} />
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
