// Шесть меш-градиентов для крупных карточек (категории, слово дня) —
// итерация 13, полный редизайн по референсам пользователя (digitXall).
// Каждому соответствует яркий цвет бейджа-иконки — в референсе цвет кружка
// с иконкой не повторяет фон карточки, а добавляет ещё один акцентный тон.
// `tint` (итерация 14, пункт 6 правок) — очень светлая заливка той же hue-
// семьи, используется как фон экрана при переходе с градиентной карточки на
// обычный плоский список (CategoryList), чтобы переход не выглядел резко.

export interface MeshStyle {
  gradient: string; // имя CSS-переменной, напр. "--mesh-amber"
  tint: string; // имя CSS-переменной светлой подложки, напр. "--mesh-amber-tint"
  badge: string; // oklch() — цвет кружка-бейджа с иконкой
  badgeForeground: string;
}

export const MESH_STYLES: MeshStyle[] = [
  // Бейдж "amber" пересобран в итерации 14: был зелёным (hue 150), что на
  // фоне правки "убрать кислотный зелёный" читалось бы как тот же цвет —
  // заменён на тёмно-синий, в тон новому акценту сайта.
  { gradient: "--mesh-amber", tint: "--mesh-amber-tint", badge: "oklch(0.48 0.18 258)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-sky", tint: "--mesh-sky-tint", badge: "oklch(0.55 0.22 300)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-rose", tint: "--mesh-rose-tint", badge: "oklch(0.62 0.25 340)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-indigo", tint: "--mesh-indigo-tint", badge: "oklch(0.58 0.2 260)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-ember", tint: "--mesh-ember-tint", badge: "oklch(0.7 0.2 50)", badgeForeground: "oklch(0.16 0 0)" },
  { gradient: "--mesh-navy", tint: "--mesh-navy-tint", badge: "oklch(0.68 0.13 200)", badgeForeground: "oklch(0.16 0 0)" },
];

export function meshStyle(index: number): MeshStyle {
  return MESH_STYLES[((index % MESH_STYLES.length) + MESH_STYLES.length) % MESH_STYLES.length];
}
