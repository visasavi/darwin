// Левая панель: бренд сайта (кнопка-логотип), флаги языка интерфейса,
// счётчик слов/значений, видимость переводов RU/AM, ссылка на методы.
// Список категорий убран отсюда в итерации 13 — категории теперь живут на
// главной как сетка градиентных карточек (см. CategoryCards.tsx), по
// референсу пользователя (digitXall), где карточки услуг — часть страницы,
// а не пункты бокового меню.

import { UI_LANGS, useI18n } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";

export function Sidebar({
  wordCount,
  meaningCount,
  onHome,
  onOpenMethods,
  onOpenCrossword,
}: {
  wordCount: number;
  meaningCount: number;
  onHome: () => void;
  onOpenMethods: () => void;
  onOpenCrossword: () => void;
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
          <span className="font-heading text-3xl font-bold tracking-tight text-foreground">
            DARW<span className="font-normal text-[var(--accent)]">IN</span>
          </span>
        </button>
        <p className="mt-1 text-[11px] leading-[1.3] tracking-wide text-muted-foreground">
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
              className={`flex size-10 items-center justify-center rounded-lg text-xl transition-colors ${
                lang === item.lang ? "bg-secondary" : "hover:bg-muted"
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

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onOpenCrossword}
          className="flex items-center gap-2 rounded-lg bg-primary/8 px-3 py-2 text-left text-sm font-medium text-primary transition-colors hover:bg-primary/15"
        >
          {t("crosswordNavLabel")}
          <span aria-hidden>→</span>
        </button>
        <button
          type="button"
          onClick={onOpenMethods}
          className="flex items-center gap-2 rounded-lg bg-primary/8 px-3 py-2 text-left text-sm font-medium text-primary transition-colors hover:bg-primary/15"
        >
          {t("methodsNavLabel")}
          <span aria-hidden>→</span>
        </button>
      </div>
    </aside>
  );
}
