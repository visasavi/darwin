// Шесть меш-градиентов для крупных карточек (категории, слово дня) —
// итерация 13, полный редизайн по референсам пользователя (digitXall).
// Каждому соответствует яркий цвет бейджа-иконки — в референсе цвет кружка
// с иконкой не повторяет фон карточки, а добавляет ещё один акцентный тон.

export interface MeshStyle {
  gradient: string; // имя CSS-переменной, напр. "--mesh-amber"
  badge: string; // oklch() — цвет кружка-бейджа с иконкой
  badgeForeground: string;
}

export const MESH_STYLES: MeshStyle[] = [
  { gradient: "--mesh-amber", badge: "oklch(0.62 0.19 150)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-sky", badge: "oklch(0.55 0.22 300)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-rose", badge: "oklch(0.62 0.25 340)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-indigo", badge: "oklch(0.58 0.2 260)", badgeForeground: "oklch(0.98 0 0)" },
  { gradient: "--mesh-ember", badge: "oklch(0.7 0.2 50)", badgeForeground: "oklch(0.16 0 0)" },
  { gradient: "--mesh-navy", badge: "oklch(0.68 0.13 200)", badgeForeground: "oklch(0.16 0 0)" },
];

export function meshStyle(index: number): MeshStyle {
  return MESH_STYLES[((index % MESH_STYLES.length) + MESH_STYLES.length) % MESH_STYLES.length];
}
