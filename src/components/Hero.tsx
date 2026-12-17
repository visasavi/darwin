// Главный экран (вместо прежнего EmptyState). Переписано в итерации 13:
// убраны стеклянная панель и жёлтые плашки (итерация 11) — пользователь
// прислала референсы digitXall и попросила именно их стиль, без остатков
// старого дизайна. Чистый светлый холст, крупный чёрно-белый редакционный
// заголовок, тёмно-синяя подсветка второй строки.
// Итерация 14 (правка): убраны декоративные фигурные скобки вокруг подсветки
// (читались как лишние кавычки); плашки статистики — со светлой заливкой
// вместо рамки (пункт 4 правок: избегать обводки у мелких UI-элементов).
// Итерация 20: слова заголовка никогда не рвутся — вместо hyphens-auto размер
// шрифта подгоняется под самое длинное слово (fitWord).

import { useI18n } from "@/lib/i18n";
import { fitWord } from "@/lib/typography";

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-secondary px-5 py-4">
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      <div className="text-sm leading-[1.4] text-muted-foreground">{label}</div>
    </div>
  );
}

export function Hero({
  wordCount,
  meaningCount,
  onOpenMethods,
}: {
  wordCount: number;
  meaningCount: number;
  onOpenMethods: () => void;
}) {
  const { t, lang } = useI18n();
  const numberFormat = new Intl.NumberFormat(lang === "am" ? "hy" : lang === "de" ? "de" : "ru");

  return (
    <div className="@container">
      <div className="text-xs leading-[1.3] font-semibold tracking-wide text-muted-foreground">
        {t("heroEyebrow")}
      </div>
      <h1
        className="mt-3 font-bold tracking-tight text-foreground"
      >
        <span
          className="block leading-[1.2] whitespace-nowrap"
          style={{ fontSize: fitWord(t("heroHeadlineBold"), 3.4, true) }}
        >
          {t("heroHeadlineBold")}
        </span>
        <span
          className="mt-1 block leading-[1.05] text-[var(--accent)]"
          style={{ fontSize: fitWord(t("heroHeadlineLight"), 3.4) }}
        >
          {t("heroHeadlineLight")}
        </span>
      </h1>
      <p className="mt-5 max-w-xl text-base leading-[1.6] text-foreground/70 md:text-lg">
        {t("heroSubtitle")}
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <StatTile value={numberFormat.format(wordCount)} label={t("heroStatWordsLabel")} />
        <StatTile value={numberFormat.format(meaningCount)} label={t("heroStatMeaningsLabel")} />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <button
          type="button"
          onClick={onOpenMethods}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("heroCtaMethods")} →
        </button>
        <span className="text-sm text-muted-foreground">{t("heroCtaBrowse")}</span>
      </div>
    </div>
  );
}
