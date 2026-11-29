import type { AyahField, AyahKey, AyahState } from "./types";

type Ayahs = Partial<Record<AyahKey, AyahState>>;

export function countAll(ayahs: Ayahs, field: AyahField): number {
  let count = 0;
  for (const state of Object.values(ayahs)) {
    if (state?.[field]) count++;
  }
  return count;
}

export function countInSurah(
  ayahs: Ayahs,
  surahId: number,
  field: AyahField,
): number {
  let count = 0;
  for (const [key, state] of Object.entries(ayahs)) {
    if (state?.[field] && key.startsWith(`${surahId}:`)) count++;
  }
  return count;
}

export function toPercent(part: number, total: number): number {
  return total === 0 ? 0 : Math.round((part / total) * 100);
}

export function countBySurah(
  ayahs: Ayahs,
  field: AyahField,
): Record<number, number> {
  const result: Record<number, number> = {};
  for (const [key, state] of Object.entries(ayahs)) {
    if (!state?.[field]) continue;
    const surahId = Number(key.split(":")[0]);
    result[surahId] = (result[surahId] ?? 0) + 1;
  }
  return result;
}