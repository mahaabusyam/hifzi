"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { buildQuiz, type Question, type QuizMode } from "@/lib/quiz";
import { surahs } from "@/lib/surahs";
import type { AyahKey, SurahContent } from "@/lib/types";
import { useProgress } from "@/store/progress";
import QuizSession from "./QuizSession";

const QUESTION_COUNT = 5;
const CHUNK = 10;
const FIELD =
  "min-h-10 rounded-control border border-outline-variant bg-surface-low px-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

type Status = "idle" | "loading" | "empty" | "error";

interface Session {
  surah: number;
  mode: QuizMode;
  questions: Question[];
}

function parseSurah(raw: string | null): number | null {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return id >= 1 && id <= 114 ? id : null;
}

function rangeOptions(count: number) {
  const options = [{ value: "all", label: "السورة كاملة", from: 1, to: count }];
  if (count > CHUNK) {
    for (let from = 1; from <= count; from += CHUNK) {
      const to = Math.min(from + CHUNK - 1, count);
      options.push({
        value: `${from}-${to}`,
        label: `الآيات ${from} – ${to}`,
        from,
        to,
      });
    }
  }
  return options;
}

export default function QuizClient() {
  const params = useSearchParams();
  const hydrated = useProgress((s) => s.hydrated);
  const reviewSurah = useProgress((s) => s.reviewSurah);
  const ayahs = useProgress((s) => s.ayahs);

  const [surahChoice, setSurahChoice] = useState<number | null>(null);
  const [rangeValue, setRangeValue] = useState("all");
  const [mode, setMode] = useState<QuizMode>("choice");
  const [status, setStatus] = useState<Status>("idle");
  const [session, setSession] = useState<Session | null>(null);

  const surahId = surahChoice ?? parseSurah(params.get("surah")) ?? reviewSurah;
  const surah = surahs[surahId - 1];
  const options = rangeOptions(surah.ayahCount);
  const range = options.find((o) => o.value === rangeValue) ?? options[0];

  const candidates: number[] = [];
  if (hydrated) {
    for (let n = range.from; n <= range.to; n++) {
      const key: AyahKey = `${surahId}:${n}`;
      if (ayahs[key]?.memorized) candidates.push(n);
    }
  }

  async function start() {
    setStatus("loading");
    try {
      const res = await fetch(`/quran/${surahId}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const content = (await res.json()) as SurahContent;
      const questions = buildQuiz({
        ayahs: content.ayahs,
        candidates,
        count: QUESTION_COUNT,
        mode,
      });
      if (questions.length === 0) {
        setStatus("empty");
        return;
      }
      setSession({ surah: surahId, mode, questions });
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

    if (session) {
    return (
      <QuizSession
        surahId={session.surah}
        surahName={surahs[session.surah - 1].name}
        mode={session.mode}
        questions={session.questions}
        onExit={() => setSession(null)}
      />
    );
  }

  return (
    <section className="flex flex-col gap-5 rounded-md border border-outline-variant bg-surface-lowest p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium">السورة</span>
          <select
            value={surahId}
            onChange={(e) => {
              setSurahChoice(Number(e.target.value));
              setRangeValue("all");
              setStatus("idle");
            }}
            className={FIELD}
          >
            {surahs.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}. {s.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium">النطاق</span>
          <select
            value={range.value}
            onChange={(e) => {
              setRangeValue(e.target.value);
              setStatus("idle");
            }}
            className={FIELD}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium">طريقة الإجابة</span>
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as QuizMode);
              setStatus("idle");
            }}
            className={FIELD}
          >
            <option value="choice">اختيارات متعددة</option>
            <option value="write">كتابة التكملة</option>
          </select>
        </label>
      </div>

      <div className="text-sm text-on-surface-variant" aria-live="polite">
        {!hydrated ? (
          <p>جاري تحميل تقدمك...</p>
        ) : candidates.length === 0 ? (
          <p>
            لا توجد آيات محفوظة ضمن هذا النطاق. علّم بعض الآيات بزر «حفظت»
            أولاً من{" "}
            <Link
              href={`/surahs/${surahId}`}
              className="font-bold text-primary hover:underline"
            >
              صفحة السورة
            </Link>
            .
          </p>
        ) : (
          <p className="tabular-nums">
            {candidates.length} آية محفوظة في هذا النطاق، ورح نختار منها
            {" "}{Math.min(QUESTION_COUNT, candidates.length)} أسئلة كحد أقصى.
          </p>
        )}
        {status === "empty" && (
          <p className="mt-2 font-medium text-on-surface">
            ما قدرنا نكوّن أسئلة من هذه الآيات (قد تكون قصيرة جداً أو لا تصلح
            لهذا النمط). جرّب نطاقاً أو نمطاً آخر.
          </p>
        )}
        {status === "error" && (
          <p className="mt-2 font-medium text-on-surface">
            تعذّر تحميل السورة. تحقق من الاتصال وحاول مجدداً.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={start}
        disabled={!hydrated || candidates.length === 0 || status === "loading"}
        className="min-h-11 w-fit rounded-control bg-primary px-8 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container disabled:opacity-50"
      >
        {status === "loading" ? "جاري التحضير..." : "ابدأ الاختبار"}
      </button>
    </section>
  );
}