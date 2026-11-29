"use client";

import Link from "next/link";
import { useState } from "react";
import { toPercent } from "@/lib/progress";
import type { Question, QuizMode } from "@/lib/quiz";
import type { AyahKey } from "@/lib/types";
import { useProgress } from "@/store/progress";
import QuestionView from "./QuestionView";

interface QuizSessionProps {
  surahId: number;
  surahName: string;
  mode: QuizMode;
  questions: Question[];
  onExit: () => void;
}

export default function QuizSession({
  surahId,
  surahName,
  mode,
  questions,
  onExit,
}: QuizSessionProps) {
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);

  const total = questions.length;
  const score = results.filter(Boolean).length;

  function handleNext() {
    if (done) return;
    if (index < total - 1) {
      setIndex(index + 1);
      return;
    }
    const answers = questions.map((q, i) => {
      const key: AyahKey = `${surahId}:${q.n}`;
      return { key, correct: results[i] };
    });
    recordQuiz({ surah: surahId, correct: score, total }, answers);
    setDone(true);
  }

  if (done) {
    const percent = toPercent(score, total);
    const missed = questions.filter((_, i) => !results[i]);

    return (
      <section className="flex flex-col gap-5 rounded-md border border-outline-variant bg-surface-lowest p-6 sm:p-8">
        <div>
          <p className="text-xs font-medium text-primary">
            انتهى الاختبار • سورة {surahName}
          </p>
          <p className="mt-1 text-3xl font-bold text-primary tabular-nums">
            {percent}% ({score} من {total})
          </p>
        </div>

        {missed.length > 0 ? (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-bold">آيات تحتاج مراجعة:</p>
            <ul className="flex flex-wrap gap-2">
              {missed.map((q) => (
                <li key={q.n}>
                  <Link
                    href={`/surahs/${surahId}#ayah-${q.n}`}
                    className="inline-flex min-h-9 items-center rounded-full bg-error-container px-4 text-xs font-medium text-on-error-container hover:opacity-90"
                  >
                    الآية {q.n}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-sm font-medium">أجبت عن كل الأسئلة بشكل صحيح، أحسنت!</p>
        )}

        <button
          type="button"
          onClick={onExit}
          className="min-h-11 w-fit rounded-control bg-primary px-8 text-sm font-bold text-on-primary hover:bg-primary-container"
        >
          اختبار جديد
        </button>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p
        aria-live="polite"
        className="w-fit rounded-full border border-outline-variant bg-surface-low px-4 py-1 text-xs font-medium tabular-nums"
      >
        النتيجة الحالية:{" "}
        <span className="font-bold text-primary">
          {score} / {total}
        </span>
      </p>
      <QuestionView
        key={index}
        question={questions[index]}
        mode={mode}
        number={index + 1}
        total={total}
        isLast={index === total - 1}
        onAnswered={(correct) => setResults((prev) => [...prev, correct])}
        onNext={handleNext}
      />
    </div>
  );
}