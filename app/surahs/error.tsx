"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3 px-4 py-16 text-center">
      <TriangleAlert size={40} className="text-outline" aria-hidden="true" />
      <h1 className="text-xl font-bold">حدث خطأ غير متوقع</h1>
      <p className="text-sm text-on-surface-variant">
        تعذّر تحميل هذه الصفحة. جرّب مرة أخرى.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-2 inline-flex min-h-10 items-center rounded-control bg-primary px-5 text-sm font-bold text-on-primary hover:bg-primary-container"
      >
        حاول مجدداً
      </button>
    </main>
  );
}