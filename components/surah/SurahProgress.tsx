"use client";

import { countInSurah, toPercent } from "@/lib/progress";
import { useProgress } from "@/store/progress";

interface SurahProgressProps {
  surahId: number;
  total: number;
}

export default function SurahProgress({ surahId, total }: SurahProgressProps) {
  const hydrated = useProgress((s) => s.hydrated);
  const ayahs = useProgress((s) => s.ayahs);

  const memorized = hydrated ? countInSurah(ayahs, surahId, "memorized") : 0;
  const percent = toPercent(memorized, total);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm tabular-nums">
        <span className="font-medium text-on-surface-variant">نسبة الحفظ</span>
        <span className="font-bold text-primary">
          {hydrated ? `${percent}% (${memorized}/${total})` : "..."}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="نسبة حفظ السورة"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container"
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-200"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}