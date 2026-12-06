// Радиальная раскладка графа коллокаций (раздел 3.1 PROJECT.md):
// слева — глаголы, справа — прилагательные, снизу — остальное.
// Координаты экранные (y вниз), угол 0° = направо, 90° = вниз, 180° = налево.

import type { Collocation } from "@/types";

export interface LayoutPoint {
  x: number;
  y: number;
}

interface Bucket {
  center: number; // градусы
  spread: number; // градусы в каждую сторону от центра
}

const BUCKET_BY_POS: Record<string, Bucket> = {
  verb: { center: 180, spread: 65 },
  adj: { center: 0, spread: 65 },
  noun: { center: 90, spread: 85 },
  adv: { center: 90, spread: 85 },
  other: { center: 90, spread: 85 },
};

export function layout(
  collocations: Collocation[],
  size: { width: number; height: number },
  margin = 48,
): LayoutPoint[] {
  const cx = size.width / 2;
  const cy = size.height / 2;
  const radius = Math.max(0, Math.min(size.width, size.height) / 2 - margin);

  const groups = new Map<string, number[]>();
  collocations.forEach((c, i) => {
    const key = BUCKET_BY_POS[c.partnerPos] ? c.partnerPos : "other";
    const list = groups.get(key);
    if (list) list.push(i);
    else groups.set(key, [i]);
  });

  const points: LayoutPoint[] = new Array(collocations.length);

  for (const [pos, indices] of groups) {
    const bucket = BUCKET_BY_POS[pos] ?? BUCKET_BY_POS.other;
    const n = indices.length;
    indices.forEach((index, i) => {
      const angleDeg =
        n === 1
          ? bucket.center
          : bucket.center + bucket.spread * (i / (n - 1) - 0.5) * 2;
      const angleRad = (angleDeg * Math.PI) / 180;
      points[index] = {
        x: cx + radius * Math.cos(angleRad),
        y: cy + radius * Math.sin(angleRad),
      };
    });
  }

  return points;
}
