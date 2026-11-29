"use client";

import Link from "next/link";
import { toPercent } from "@/lib/progress";
import { getSurah } from "@/lib/surahs";
import { useProgress } from "@/store/progress";

const dateFormat = new Intl.DateTimeFormat("ar-u-nu-latn", {
  dateStyle: "medium",
  timeStyle: "short",
});

const CARD =
  "flex flex-col gap-3 rounded-md border border-outline-variant bg-surface-lowest p-6";

export default function QuizHistory() {
  const hydrated = useProgress((s) => s.hydrated);
  const history = useProgress((s) => s.quizHistory);
  const needsReview = useProgress((s) => s.needsReview);

  if (!hydrated) {
    return (
      <div
        aria-hidden="true"
        className="h-32 animate-pulse rounded-md border border-outline-variant bg-surface-lowest"
      />
    );
  }

  const review = Object.entries(needsReview)
    .flatMap(([key, entry]) => {
      if (!entry) return [];
      const [surahId, ayah] = key.split(":").map(Number);
      const surah = getSurah(surahId);
      return surah ? [{ key, surah, ayah, misses: entry.misses }] : [];
    })
    .sort((a, b) => b.misses - a.misses)
    .slice(0, 12);

  return (
    <>
      <section className={CARD}>
        <h2 className="font-bold">آيات تحتاج مراجعة</h2>
        {review.length === 0 ? (
          <p className="text-sm text-on-surface-variant">
            لا توجد آيات تحتاج مراجعة حالياً. الآيات اللي بتخطئ فيها بالاختبار
            بتظهر هنا.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {review.map(({ key, surah, ayah, misses }) => (
              <li key={key}>
                <Link
                  href={`/surahs/${surah.id}#ayah-${ayah}`}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full bg-error-container px-4 text-xs font-medium text-on-error-container hover:opacity-90"
                >
                  سورة {surah.name} — الآية {ayah}
                  <span className="tabular-nums opacity-80">×{misses}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={CARD}>
        <h2 className="font-bold">سجل الاختبارات السابقة</h2>
        {history.length === 0 ? (
          <p className="text-sm text-on-surface-variant">
            لا توجد اختبارات سابقة بعد.
          </p>
        ) : (
          <ul className="flex flex-col">
            {history.map((item) => (
              <li
                key={item.at}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 py-2 text-sm last:border-0"
              >
                <span className="font-bold">
                  سورة {getSurah(item.surah)?.name}
                </span>
                <span className="flex items-center gap-4 tabular-nums">
                  <span className="font-medium text-primary">
                    {toPercent(item.correct, item.total)}% ({item.correct} من{" "}
                    {item.total})
                  </span>
                  <span className="text-on-surface-variant">
                    {dateFormat.format(item.at)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}