"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark, BadgeCheck, ChevronLeft, History } from "lucide-react";
import { toPercent } from "@/lib/progress";
import { getSurah } from "@/lib/surahs";
import { useProgress } from "@/store/progress";

export default function ActivityCard() {
  const hydrated = useProgress((s) => s.hydrated);
  const lastOpened = useProgress((s) => s.lastOpened);
  const lastQuiz = useProgress((s) => s.quizHistory[0] ?? null);

  if (!hydrated) {
    return (
      <div
        aria-hidden="true"
        className="h-72 animate-pulse rounded-md border border-outline-variant bg-surface-lowest lg:col-span-5"
      />
    );
  }

  const openedSurah = lastOpened ? getSurah(lastOpened.surah) : undefined;
  const quizSurah = lastQuiz ? getSurah(lastQuiz.surah) : undefined;

  return (
    <article className="flex flex-col justify-between gap-6 rounded-md border border-outline-variant bg-surface-lowest p-6 sm:p-8 lg:col-span-5">
      <div className="flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <h2 className="text-lg font-bold">أحدث النشاط</h2>
          <History size={20} className="text-outline" aria-hidden="true" />
        </header>

        <div className="flex flex-col gap-3">
          {lastOpened && openedSurah ? (
            <Link
              href={`/surahs/${openedSurah.id}#ayah-${lastOpened.ayah}`}
              className="flex items-center justify-between gap-3 rounded-control border border-outline-variant/60 bg-surface-low p-4 transition-colors duration-150 hover:border-primary/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                  <Bookmark size={18} aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-on-surface-variant">
                    آخر سورة تم فتحها
                  </span>
                  <span className="font-bold tabular-nums">
                    سورة {openedSurah.name} — الآية {lastOpened.ayah}
                  </span>
                </div>
              </div>
              <ChevronLeft size={20} className="text-outline" aria-hidden="true" />
            </Link>
          ) : (
            <EmptyRow
              icon={<Bookmark size={18} aria-hidden="true" />}
              text="لم تفتح أي سورة بعد. ابدأ من مراجعة اليوم."
            />
          )}

          {lastQuiz && quizSurah ? (
            <Link
              href={`/quiz?surah=${quizSurah.id}`}
              className="flex items-center justify-between gap-3 rounded-control border border-outline-variant/60 bg-surface-low p-4 transition-colors duration-150 hover:border-primary/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-success-container text-on-success-container">
                  <BadgeCheck size={18} aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-on-surface-variant">
                    آخر نتيجة اختبار
                  </span>
                  <span className="font-bold tabular-nums">
                    سورة {quizSurah.name}:{" "}
                    {toPercent(lastQuiz.correct, lastQuiz.total)}% (
                    {lastQuiz.correct} من {lastQuiz.total})
                  </span>
                </div>
              </div>
              <ChevronLeft size={20} className="text-outline" aria-hidden="true" />
            </Link>
          ) : (
            <EmptyRow
              icon={<BadgeCheck size={18} aria-hidden="true" />}
              text="لم تُجرِ اختباراً بعد. اختبر حفظك لتعرف مستواك."
            />
          )}
        </div>
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-outline-variant/60 pt-4">
        <span className="text-sm text-on-surface-variant">
          استعرض جميع السور المتاحة
        </span>
        <Link
          href="/surahs"
          className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
        >
          فهرس السور
          <ArrowLeft size={18} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}

function EmptyRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-control border border-dashed border-outline-variant bg-surface-low p-4 text-sm text-on-surface-variant">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-container text-outline">
        {icon}
      </span>
      {text}
    </div>
  );
}