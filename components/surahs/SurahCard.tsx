import Link from "next/link";
import { toPercent } from "@/lib/progress";
import { PLACE_LABEL } from "@/lib/surahs";
import type { Surah } from "@/lib/types";

interface SurahCardProps {
  surah: Surah;
  memorized: number;
  isToday: boolean;
}

export default function SurahCard({ surah, memorized, isToday }: SurahCardProps) {
  const percent = toPercent(memorized, surah.ayahCount);

  return (
    <Link
      href={`/surahs/${surah.id}`}
      className="flex h-full flex-col justify-between gap-4 rounded-md border border-outline-variant bg-surface-lowest p-5 transition-colors duration-150 hover:border-primary/50 hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div className="flex flex-col gap-2">
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-surface-container text-xs font-medium text-primary tabular-nums">
              {surah.id}
            </span>
            <h2 className="text-lg font-bold">سورة {surah.name}</h2>
          </div>
          <div className="flex flex-wrap justify-end gap-1">
            {percent === 100 && (
              <span className="rounded-full bg-success-container px-2 py-0.5 text-xs font-medium text-on-success-container">
                مكتملة
              </span>
            )}
            {isToday && (
              <span className="rounded-full bg-accent-container px-2 py-0.5 text-xs font-medium text-on-accent-container">
                مراجعة اليوم
              </span>
            )}
          </div>
        </header>
        <p className="text-sm text-on-surface-variant tabular-nums">
          {PLACE_LABEL[surah.place]} • {surah.ayahCount} آية • {memorized} آية
          محفوظة
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between text-xs font-medium tabular-nums">
          <span className="text-on-surface-variant">نسبة الحفظ</span>
          <span className="text-primary">{percent}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={`نسبة حفظ سورة ${surah.name}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="h-2 w-full overflow-hidden rounded-full bg-surface-container"
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </Link>
  );
}