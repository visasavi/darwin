// Флаги языка интерфейса — в боковой панели и на странице методов (итерация 20).

import { UI_LANGS, useI18n } from "@/lib/i18n";

export function LangSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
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
  );
}
