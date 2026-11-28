import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  AyahField,
  AyahKey,
  AyahState,
  LastOpened,
  QuizResult,
} from "@/lib/types";

interface ProgressStore {
  hydrated: boolean;
  userName: string;
  reviewSurah: number;
  ayahs: Partial<Record<AyahKey, AyahState>>;
  lastOpened: LastOpened | null;
  lastQuiz: QuizResult | null;
  setHydrated: () => void;
  setUserName: (name: string) => void;
  setReviewSurah: (surah: number) => void;
  toggleAyah: (key: AyahKey, field: AyahField) => void;
  setLastOpened: (value: LastOpened) => void;
  setLastQuiz: (value: QuizResult) => void;
}

export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      hydrated: false,
      userName: "",
      reviewSurah: 67,
      ayahs: {},
      lastOpened: null,
      lastQuiz: null,

      setHydrated: () => set({ hydrated: true }),
      setUserName: (userName) => set({ userName }),
      setReviewSurah: (reviewSurah) => set({ reviewSurah }),
      setLastOpened: (lastOpened) => set({ lastOpened }),
      setLastQuiz: (lastQuiz) => set({ lastQuiz }),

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
        lastQuiz: s.lastQuiz,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);