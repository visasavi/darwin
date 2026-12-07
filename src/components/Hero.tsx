// Главный экран (вместо прежнего EmptyState). Переписано в итерации 13:
// убраны стеклянная панель и жёлтые плашки (итерация 11) — пользователь
// прислала референсы digitXall и попросила именно их стиль, без остатков
// старого дизайна. Чистый светлый холст, крупный чёрно-белый редакционный
// заголовок, неоновая подсветка второй строки в фигурных скобках — приём
// digitXall ("{ is support }") — и минималистичные плашки статистики с
// тонкой рамкой вместо плотной заливки.

import { useI18n } from "@/lib/i18n";

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border-2 border-foreground px-5 py-4">
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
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
    <div>
      <div className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {t("heroEyebrow")}
      </div>
      <h1 className="mt-3 text-4xl leading-[1.05] font-bold tracking-tight text-foreground md:text-6xl">
        {t("heroHeadlineBold")}
        <br />
        <span className="text-[var(--accent)]">{"{ "}{t("heroHeadlineLight")}{" }"}</span>
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/70 md:text-lg">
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
