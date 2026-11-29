"use client";

import { useState } from "react";
import { CircleCheck, Info, Lightbulb } from "lucide-react";
import { isCorrect, type Question, type QuizMode } from "@/lib/quiz";

interface QuestionViewProps {
  question: Question;
  mode: QuizMode;
  number: number;
  total: number;
  isLast: boolean;
  onAnswered: (correct: boolean) => void;
  onNext: () => void;
}

const CHOICE =
  "flex min-h-14 items-center justify-between gap-3 rounded-md border px-5 py-3 text-start font-quran text-[22px] leading-[42px] transition-colors duration-150";

export default function QuestionView({
  question,
  mode,
  number,
  total,
  isLast,
  onAnswered,
  onNext,
}: QuestionViewProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const answer = mode === "choice" ? (selected ?? "") : typed;
  const locked = result !== null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked || !answer.trim()) return;
    const correct = isCorrect(answer, question.missing);
    setResult(correct);
    onAnswered(correct);
  }

  function choiceClass(choice: string): string {
    if (!locked) {
      return choice === selected
        ? "border-2 border-primary bg-secondary-container text-on-secondary-container"
        : "border-outline-variant bg-surface-low hover:border-primary";
    }
    if (isCorrect(choice, question.missing)) {
      return "border-on-success-container/40 bg-success-container text-on-success-container";
    }
    if (choice === selected) {
      return "border-error/50 bg-error-container text-on-error-container";
    }
    return "border-outline-variant bg-surface-low opacity-60";
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-md border border-outline-variant bg-surface-lowest p-6 sm:p-8"
    >
      <header className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-primary tabular-nums">
          السؤال {number} من {total}
        </span>
        <button
          type="button"
          onClick={() => setShowHint(true)}
          disabled={locked || showHint}
          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-accent-container px-4 text-xs font-medium text-on-accent-container hover:opacity-90 disabled:opacity-50"
        >
          <Lightbulb size={16} aria-hidden="true" />
          تلميح
        </button>
      </header>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-on-surface-variant">
          أكمل الآية الناقصة:
        </p>
        <div className="rounded-md border border-outline-variant/60 bg-surface-low p-6">
          <p className="text-center font-quran text-[28px] leading-[54px]">
            {question.prompt}
          </p>
        </div>
        {showHint && (
          <p className="rounded-control bg-accent-container/60 px-4 py-2 text-sm text-on-accent-container">
            تلميح: {question.hint}
          </p>
        )}
      </div>

      {mode === "choice" ? (
        <div role="radiogroup" aria-label="الخيارات" className="flex flex-col gap-2">
          {question.choices.map((choice) => {
            const right = isCorrect(choice, question.missing);
            return (
              <button
                key={choice}
                type="button"
                role="radio"
                aria-checked={choice === selected}
                disabled={locked}
                onClick={() => setSelected(choice)}
                className={`${CHOICE} ${choiceClass(choice)}`}
              >
                <span>{choice}</span>
                {locked && right && (
                  <CircleCheck size={20} aria-label="الإجابة الصحيحة" />
                )}
                {locked && !right && choice === selected && (
                  <Info size={20} aria-label="إجابتك" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium">اكتب الجزء الناقص من الآية:</span>
          <input
            type="text"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={locked}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="اكتب الكلمات المكملة للآية..."
            className="min-h-12 rounded-control border border-outline-variant bg-surface-lowest px-4 font-quran text-[22px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
          />
        </label>
      )}

      {locked && (
        <div
          role="status"
          className={`flex flex-col gap-2 rounded-md border p-4 ${
            result
              ? "border-on-success-container/30 bg-success-container/50"
              : "border-error/40 bg-error-container/50"
          }`}
        >
          <p className="flex items-center gap-2 font-bold">
            {result ? (
              <CircleCheck size={20} aria-hidden="true" />
            ) : (
              <Info size={20} aria-hidden="true" />
            )}
            {result ? "إجابة صحيحة، أحسنت!" : "تحتاج لمراجعة — الإجابة الصحيحة:"}
          </p>
          <p className="font-quran text-[22px] leading-[42px]">{question.full}</p>
        </div>
      )}

      <footer className="flex items-center justify-between gap-3 border-t border-outline-variant/60 pt-4">
        {locked ? (
          <button
            key="next"
            type="button"
            onClick={onNext}
            className="min-h-11 rounded-control bg-primary px-8 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container"
          >
            {isLast ? "إنهاء وحفظ النتيجة" : "السؤال التالي"}
          </button>
        ) : (
          <button
            key="check"
            type="submit"
            disabled={!answer.trim()}
            className="min-h-11 rounded-control bg-primary px-8 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container disabled:opacity-50"
          >
            تحقق من الإجابة
          </button>
        )}
      </footer>
    </form>
  );
}