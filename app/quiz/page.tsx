import type { Metadata } from "next";
import { Suspense } from "react";
import QuizClient from "@/components/quiz/QuizClient";
import QuizHistory from "@/components/quiz/QuizHistory";

export const metadata: Metadata = {
  title: "الاختبار",
  description: "أكمل الآية الناقصة لتثبيت الحفظ وقياس دقتك",
};

export default function QuizPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">الاختبار التفاعلي</h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          أكمل الآية الناقصة لتثبيت الحفظ وقياس الدقة.
        </p>
      </header>
      <Suspense fallback={<QuizSkeleton />}>
        <QuizClient />
      </Suspense>
      <QuizHistory />
    </main>
  );
}

function QuizSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-64 animate-pulse rounded-md border border-outline-variant bg-surface-lowest"
    />
  );
}