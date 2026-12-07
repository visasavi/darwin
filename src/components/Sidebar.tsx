// Левая панель дашборда: бренд сайта (кнопка-логотип, заменила прежний
// текстовый ярлык «Язык интерфейса» — итерация 10), флаги языка интерфейса,
// счётчик слов/значений, видимость переводов RU/AM, категории (раздел
// «Дашборд», ITERATIONS.md итерация 3). Оглавление текущей карточки убрано в
// итерации 10 — вместо него цветные акценты прямо внутри статьи
// (см. src/components/WordCard.tsx).

import type { Category } from "@/lib/categories";
import { categoryLabel } from "@/lib/categories";
import { UI_LANGS, useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";

export function Sidebar({
  wordCount,
  meaningCount,
  categories,
  activeCategory,
  onSelectCategory,
  onHome,
  onOpenMethods,
}: {
  wordCount: number;
  meaningCount: number;
  categories: Category[];
  activeCategory: string | null;
  onSelectCategory: (tag: string) => void;
  onHome: () => void;
  onOpenMethods: () => void;
}) {
  const { lang, setLang, t } = useI18n();
  const { showRu, showAm, setShowRu, setShowAm } = useSettings();

  const numberFormat = new Intl.NumberFormat(lang === "am" ? "hy" : lang === "de" ? "de" : "ru");

  return (
    <aside className="flex w-full flex-col gap-6 border-b bg-sidebar p-5 md:h-screen md:w-64 md:shrink-0 md:overflow-y-auto md:border-b-0 md:border-r md:p-6 md:sticky md:top-0">
      <div>
        <button
          type="button"
          onClick={onHome}
          className="text-left transition-opacity hover:opacity-80"
        >
          <span className="font-heading text-3xl font-bold tracking-tight text-primary">
            DARW<span className="font-normal text-accent-foreground/70">IN</span>
          </span>
        </button>
        <p className="mt-1 text-[11px] tracking-wide text-muted-foreground uppercase">
          {t("brandSubtitle")}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("statsLine", {
            words: numberFormat.format(wordCount),
            meanings: numberFormat.format(meaningCount),
          })}
        </p>
      </div>

      <div>
        <div className="flex gap-1.5" role="group" aria-label={t("interfaceLangLabel")}>
          {UI_LANGS.map((item) => (
            <button
              key={item.lang}
              type="button"
              onClick={() => setLang(item.lang)}
              title={item.label}
              aria-label={item.label}
              aria-pressed={lang === item.lang}
              className={`flex size-10 items-center justify-center rounded-lg border text-xl transition-colors ${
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
        <div className="flex flex-col gap-2 text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showRu}
              onChange={(e) => setShowRu(e.target.checked)}
              className="size-4 accent-primary"
            />
            {t("showRu")}
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showAm}
              onChange={(e) => setShowAm(e.target.checked)}
              className="size-4 accent-primary"
            />
            {t("showAm")}
          </label>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenMethods}
        className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-left text-sm font-medium text-primary transition-colors hover:bg-primary/10"
      >
        {t("methodsNavLabel")}
        <span aria-hidden>→</span>
      </button>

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
                className={`flex items-center justify-between rounded-md px-2 py-1 text-left hover:bg-muted hover:text-foreground ${
                  activeCategory === c.tag ? "bg-secondary text-foreground" : "text-muted-foreground"
                }`}
              >
                <span>{categoryLabel(c.tag, lang)}</span>
                <span className="text-xs text-muted-foreground">{c.count}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </aside>
  );
}
