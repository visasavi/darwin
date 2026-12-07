// Главный экран (вместо прежнего EmptyState) — итерация 11: крупная
// редакционная типографика + стеклянная панель поверх градиентного фона
// (см. index.css), плашки статистики насыщенным жёлтым — "модное" решение,
// которое попросил пользователь, и ссылка на отдельную страницу "Методы и
// источники" (MethodsPage.tsx) с методологией из магистерской диссертации.

import { useI18n } from "@/lib/i18n";

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-brand-yellow px-5 py-4 text-brand-yellow-foreground">
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      <div className="text-sm">{label}</div>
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
    <div className="rounded-3xl border border-white/40 bg-card/55 p-8 shadow-lg backdrop-blur-xl md:p-12">
      <div className="text-xs font-semibold tracking-[0.2em] text-primary">{t("heroEyebrow")}</div>
      <h1 className="mt-3 text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
        {t("heroHeadlineBold")}
        <br />
        <span className="font-normal text-muted-foreground">{t("heroHeadlineLight")}</span>
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">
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
