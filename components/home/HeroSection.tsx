"use client";

import { Pencil } from "lucide-react";
import { TOTAL_AYAHS } from "@/lib/constants";
import { countAll, toPercent } from "@/lib/progress";
import { getSurah } from "@/lib/surahs";
import { useProgress } from "@/store/progress";
import { useUI } from "@/store/ui";

export default function HeroSection() {
  const hydrated = useProgress((s) => s.hydrated);
  const userName = useProgress((s) => s.userName);
  const reviewSurah = useProgress((s) => s.reviewSurah);
  const ayahs = useProgress((s) => s.ayahs);
  const openProfile = useUI((s) => s.openProfile);

  if (!hydrated) return <HeroSkeleton />;

  const surah = getSurah(reviewSurah);
  const memorized = countAll(ayahs, "memorized");
  const percent = toPercent(memorized, TOTAL_AYAHS);

  return (
    <section className="rounded-md border border-outline-variant bg-surface-lowest p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-primary">
            متابعة الحفظ اليومية
          </p>
          <h1 className="mt-1 text-balance text-2xl font-bold sm:text-3xl">
            {userName ? `أهلاً ${userName}` : "أهلاً بك"}، مراجعة اليوم:{" "}
            {surah ? `سورة ${surah.name}` : "لم تُحدَّد بعد"}
          </h1>
          <p className="mt-2 text-sm text-on-surface-variant">
            خطوة هادئة ومستمرة كل يوم تُثبّت الحفظ وتُيسّر المراجعة.
          </p>
        </div>
        <button
          type="button"
          onClick={openProfile}
          className="inline-flex min-h-11 items-center gap-2 rounded-control border border-outline-variant px-4 text-sm font-bold text-primary transition-colors duration-150 hover:bg-surface-low"
        >
          <Pencil size={18} aria-hidden="true" />
          تعديل الاسم والسورة
        </button>
      </div>

      <div className="mt-6 border-t border-outline-variant/60 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold">نسبة الحفظ الإجمالية</span>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="text-sm text-on-surface-variant">
              {memorized.toLocaleString("en-US")} من{" "}
              {TOTAL_AYAHS.toLocaleString("en-US")} آية
            </span>
            <span className="font-bold text-primary">{percent}%</span>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="نسبة الحفظ الإجمالية"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="mt-2 h-3 w-full overflow-hidden rounded-full bg-surface-container"
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-200"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </section>
  );
}

function HeroSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-52 animate-pulse rounded-md border border-outline-variant bg-surface-lowest"
    />
  );
}