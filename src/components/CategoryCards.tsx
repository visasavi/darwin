// Сетка карточек категорий на главной (итерация 13 — полный редизайн по
// референсам пользователя digitXall: "02 – Our Services" — крупные
// градиентные карточки с иконкой, заголовком, описанием, разделителем и
// бейджами вместо прежнего плоского списка тэгов в сайдбаре). Сайдбар
// больше не показывает категории — это единственная точка входа в них.

import {
  Briefcase,
  Cpu,
  Equal,
  GraduationCap,
  HardHat,
  Handshake,
  type LucideIcon,
  Landmark,
  Scale,
  Settings2,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  Globe2,
} from "lucide-react";

import { categoryDescription, categoryLabel, type Category } from "@/lib/categories";
import { useI18n } from "@/lib/i18n";
import { fitWord } from "@/lib/typography";
import { meshStyle } from "@/lib/meshGradients";

const CATEGORY_ICON: Record<string, LucideIcon> = {
  "труд": Briefcase,
  "право": Scale,
  "общество": Users,
  "экономика": TrendingUp,
  "управление": Settings2,
  "политика": Landmark,
  "образование": GraduationCap,
  "соцобеспечение": ShieldCheck,
  "оплата": Wallet,
  "охрана труда": HardHat,
  "профсоюзы": Handshake,
  "цифровизация": Cpu,
  "гендер": Equal,
  "миграция": Globe2,
};

function CategoryCard({
  category,
  index,
  onSelect,
}: {
  category: Category;
  index: number;
  onSelect: (tag: string) => void;
}) {
  const { lang, t } = useI18n();
  const style = meshStyle(index);
  const Icon = CATEGORY_ICON[category.tag] ?? Users;
  const description = categoryDescription(category.tag, lang);
  const numberFormat = new Intl.NumberFormat(lang === "am" ? "hy" : lang === "de" ? "de" : "ru");

  return (
    <button
      type="button"
      onClick={() => onSelect(category.tag)}
      className="group relative flex flex-col overflow-hidden rounded-3xl p-6 text-left text-white shadow-md transition-transform hover:-translate-y-1 md:p-7"
      style={{ background: `var(${style.gradient})` }}
    >
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-full"
        style={{ background: style.badge, color: style.badgeForeground }}
        aria-hidden
      >
        <Icon className="size-5" />
      </span>

      <div className="@container mt-5 w-full">
        <h3
          className="leading-[1.2] font-bold tracking-tight capitalize"
          style={{ fontSize: fitWord(categoryLabel(category.tag, lang), 1.875) }}
        >
          {categoryLabel(category.tag, lang)}
        </h3>
      </div>

      {description && <p className="mt-3 text-sm leading-[1.6] text-white/85">{description}</p>}

      <div className="mt-5 border-t border-white/25 pt-3">
        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
          {t("categoryCardWordCount", { count: numberFormat.format(category.count) })}
        </span>
      </div>
    </button>
  );
}

export function CategoryCards({
  categories,
  onSelect,
}: {
  categories: Category[];
  onSelect: (tag: string) => void;
}) {
  const { t } = useI18n();
  if (categories.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="mb-4 text-xs leading-[1.3] font-semibold tracking-wide text-muted-foreground">
        {t("categoriesTitle")}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, i) => (
          <CategoryCard key={category.tag} category={category} index={i} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
