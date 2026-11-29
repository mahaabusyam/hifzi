import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  AyahField,
  AyahKey,
  AyahState,
  LastOpened,
  QuizResult,
  ReviewEntry,
} from "@/lib/types";

const HISTORY_LIMIT = 20;

interface ProgressStore {
  hydrated: boolean;
  userName: string;
  reviewSurah: number;
  ayahs: Partial<Record<AyahKey, AyahState>>;
  lastOpened: LastOpened | null;
  quizHistory: QuizResult[];
  needsReview: Partial<Record<AyahKey, ReviewEntry>>;
  setHydrated: () => void;
  setUserName: (name: string) => void;
  setReviewSurah: (surah: number) => void;
  toggleAyah: (key: AyahKey, field: AyahField) => void;
  setLastOpened: (value: LastOpened) => void;
  recordQuiz: (
    result: Omit<QuizResult, "at">,
    answers: { key: AyahKey; correct: boolean }[],
  ) => void;
}

export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      hydrated: false,
      userName: "",
      reviewSurah: 67,
      ayahs: {},
      lastOpened: null,
      quizHistory: [],
      needsReview: {},

      setHydrated: () => set({ hydrated: true }),
      setUserName: (userName) => set({ userName }),
      setReviewSurah: (reviewSurah) => set({ reviewSurah }),
      setLastOpened: (lastOpened) => set({ lastOpened }),

      toggleAyah: (key, field) =>
        set((state) => {
          const current = state.ayahs[key] ?? {
            memorized: false,
            listened: false,
            updatedAt: 0,
          };
          return {
            ayahs: {
              ...state.ayahs,
              [key]: {
                ...current,
                [field]: !current[field],
                updatedAt: Date.now(),
              },
            },
          };
        }),

      recordQuiz: (result, answers) =>
        set((state) => {
          const now = Date.now();
          const needsReview = { ...state.needsReview };
          for (const { key, correct } of answers) {
            if (correct) {
              delete needsReview[key];
            } else {
              needsReview[key] = {
                misses: (needsReview[key]?.misses ?? 0) + 1,
                updatedAt: now,
              };
            }
          }
          return {
            quizHistory: [{ ...result, at: now }, ...state.quizHistory].slice(
              0,
              HISTORY_LIMIT,
            ),
            needsReview,
          };
        }),
    }),
    {
      name: "hifzi-progress",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        userName: s.userName,
        reviewSurah: s.reviewSurah,
        ayahs: s.ayahs,
        lastOpened: s.lastOpened,
        quizHistory: s.quizHistory,
        needsReview: s.needsReview,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);