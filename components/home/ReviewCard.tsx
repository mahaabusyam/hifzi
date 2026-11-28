"use client";

import Link from "next/link";
import { BookOpen, ClipboardCheck } from "lucide-react";
import { countInSurah, toPercent } from "@/lib/progress";
import { getSurah, PLACE_LABEL } from "@/lib/surahs";
import { useProgress } from "@/store/progress";

export default function ReviewCard() {
  const hydrated = useProgress((s) => s.hydrated);
  const reviewSurah = useProgress((s) => s.reviewSurah);
  const ayahs = useProgress((s) => s.ayahs);

  if (!hydrated) {
    return (
      <div
        aria-hidden="true"
        className="h-72 animate-pulse rounded-md border border-outline-variant bg-surface-lowest lg:col-span-7"
      />
    );
  }

  const surah = getSurah(reviewSurah);
  if (!surah) return null;

  const memorized = countInSurah(ayahs, surah.id, "memorized");
  const listened = countInSurah(ayahs, surah.id, "listened");
  const percent = toPercent(memorized, surah.ayahCount);

  return (
    <article className="flex flex-col justify-between gap-6 rounded-md border border-outline-variant bg-surface-lowest p-6 sm:p-8 lg:col-span-7">
      <div className="flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-accent-container text-on-accent-container">
              <BookOpen size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-on-accent-container">
                مراجعة اليوم
              </p>
              <h2 className="text-xl font-bold">سورة {surah.name}</h2>
            </div>
          </div>
          <span className="rounded-full bg-accent-container px-3 py-1 text-xs font-medium text-on-accent-container tabular-nums">
            {surah.ayahCount} آية • {PLACE_LABEL[surah.place]}
          </span>
        </header>

        <p className="text-pretty leading-7 text-on-surface-variant">
          ركّز اليوم على تثبيت الآيات التي حفظتها في سورة {surah.name}، مع
          الاستماع لتلاوة القارئ أحمد النفيس ومراجعة التفسير الميسّر.
        </p>

        <div className="flex items-center justify-between gap-4 rounded-control bg-surface-low p-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-on-surface-variant">
              تقدّم السورة الحالي
            </span>
            <span className="font-bold tabular-nums">
              {memorized} آية محفوظة • {listened} آية مسمّعة
            </span>
          </div>
          <span className="text-2xl font-bold text-primary tabular-nums">
            {percent}%
          </span>
        </div>
      </div>

      <footer className="flex flex-wrap items-center gap-3 border-t border-outline-variant/60 pt-4">
        <Link
          href={`/surahs/${surah.id}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-primary px-5 py-2 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container"
        >
          <BookOpen size={20} aria-hidden="true" />
          ابدأ مراجعة سورة {surah.name}
        </Link>
        <Link
          href={`/quiz?surah=${surah.id}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-outline-variant bg-surface-lowest px-5 py-2 text-sm font-bold text-primary transition-colors duration-150 hover:bg-surface-low"
        >
          <ClipboardCheck size={20} aria-hidden="true" />
          اختبر حفظك الآن
        </Link>
      </footer>
    </article>
  );
}