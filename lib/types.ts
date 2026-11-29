export type AyahKey = `${number}:${number}`; // مثال: "67:18"

export type AyahField = "memorized" | "listened";

export interface AyahState {
  memorized: boolean;
  listened: boolean;
  updatedAt: number;
}
export interface Surah {
  id: number;
  name: string;
  ayahCount: number;
  place: "makki" | "madani";
}
export interface LastOpened {
  surah: number;
  ayah: number;
}

export interface QuizResult {
  surah: number;
  correct: number;
  total: number;
  at: number;
}

export interface ReviewEntry {
  misses: number;
  updatedAt: number;
}

export interface Ayah {
  n: number;
  text: string;
  tafsir: string | null;
  tafsirFrom?: number;
}

export interface SurahContent {
  id: number;
  ayahs: Ayah[];
}