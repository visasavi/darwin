// Левая панель дашборда: язык интерфейса (флаги), видимость переводов RU/AM,
// оглавление текущей карточки (раздел «Дашборд», ITERATIONS.md итерация 3).

import { SECTION_IDS } from "@/components/WordCard";
import type { Category } from "@/lib/categories";
import { UI_LANGS, useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Sidebar({
  showToc,
  categories,
  activeCategory,
  onSelectCategory,
}: {
  showToc: boolean;
  categories: Category[];
  activeCategory: string | null;
  onSelectCategory: (tag: string) => void;
}) {
  const { lang, setLang, t } = useI18n();
  const { showRu, showAm, setShowRu, setShowAm } = useSettings();

  const tocItems: { id: string; labelKey: "tocTranslations" | "tocDescription" | "tocExamples" | "tocCollocations" | "tocExtra" }[] = [
    { id: SECTION_IDS.translations, labelKey: "tocTranslations" },
    { id: SECTION_IDS.description, labelKey: "tocDescription" },
    { id: SECTION_IDS.examples, labelKey: "tocExamples" },
    { id: SECTION_IDS.collocations, labelKey: "tocCollocations" },
    { id: SECTION_IDS.extra, labelKey: "tocExtra" },
  ];

  return (
    <aside className="flex w-full flex-col gap-5 border-b p-4 md:h-screen md:w-56 md:shrink-0 md:overflow-y-auto md:border-b-0 md:border-r md:p-5 md:sticky md:top-0">
      <div>
        <div className="mb-2 text-xs font-medium tracking-wide text-muted-foreground">
          {t("interfaceLangLabel")}
        </div>
        <div className="flex gap-1.5">
          {UI_LANGS.map((item) => (
            <button
              key={item.lang}
              type="button"
              onClick={() => setLang(item.lang)}
              title={item.label}
              aria-label={item.label}
              aria-pressed={lang === item.lang}
              className={`flex size-9 items-center justify-center rounded-md border text-lg transition-colors ${
                lang === item.lang
                  ? "border-ring bg-secondary"
                  : "border-transparent hover:bg-muted"
              }`}
            >
              {item.flag}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-medium tracking-wide text-muted-foreground">
          {t("visibilityLabel")}
        </div>
        <div className="flex flex-col gap-1.5 text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showRu}
              onChange={(e) => setShowRu(e.target.checked)}
              className="size-4 accent-foreground"
            />
            {t("showRu")}
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showAm}
              onChange={(e) => setShowAm(e.target.checked)}
              className="size-4 accent-foreground"
            />
            {t("showAm")}
          </label>
        </div>
      </div>

      {categories.length > 0 && (
        <div>
          <div className="mb-2 text-xs font-medium tracking-wide text-muted-foreground">
            {t("categoriesTitle")}
          </div>
          <nav className="flex flex-col gap-1 text-sm">
            {categories.map((c) => (
              <button
                key={c.tag}
                type="button"
                onClick={() => onSelectCategory(c.tag)}
                className={`flex items-center justify-between rounded px-1.5 py-0.5 text-left hover:bg-muted hover:text-foreground ${
                  activeCategory === c.tag ? "bg-secondary text-foreground" : "text-muted-foreground"
                }`}
              >
                <span>{c.tag}</span>
                <span className="text-xs text-muted-foreground">{c.count}</span>
              </button>
            ))}
          </nav>
        </div>
      )}

      {showToc && (
        <div>
          <div className="mb-2 text-xs font-medium tracking-wide text-muted-foreground">
            {t("tocTitle")}
          </div>
          <nav className="flex flex-col gap-1 text-sm">
            {tocItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded px-1.5 py-0.5 text-left text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {t(item.labelKey)}
              </button>
            ))}
          </nav>
        </div>
      )}
    </aside>
  );
}
