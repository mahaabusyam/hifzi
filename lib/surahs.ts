import data from "@/data/surahs.json";
import type { Surah } from "./types";

export const surahs = data as Surah[];

export function getSurah(id: number): Surah | undefined {
  return surahs.find((s) => s.id === id);
}

export const PLACE_LABEL = { makki: "مكية", madani: "مدنية" } as const;