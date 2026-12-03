import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff } from "lucide-react";

export const metadata: Metadata = {
  title: "بدون إنترنت",
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3 px-4 py-16 text-center">
      <WifiOff size={40} className="text-outline" aria-hidden="true" />
      <h1 className="text-xl font-bold">أنت بدون إنترنت</h1>
      <p className="text-sm leading-7 text-on-surface-variant">
        هذه الصفحة غير محفوظة على جهازك. السور والتفسير والاختبار وتقدمك
        تعمل بشكل طبيعي بدون إنترنت. التلاوة الصوتية فقط تحتاج اتصالاً.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex min-h-10 items-center rounded-control bg-primary px-5 text-sm font-bold text-on-primary hover:bg-primary-container"
      >
        العودة إلى الرئيسية
      </Link>
    </main>
  );
}