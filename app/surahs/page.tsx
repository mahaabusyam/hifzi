import type { Metadata } from "next";
import SurahBrowser from "@/components/surahs/SurahBrowser";

export const metadata: Metadata = {
  title: "فهرس السور",
  description: "تصفّح سور القرآن الكريم وتابع نسبة حفظك لكل سورة",
};

export default function SurahsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">فهرس السور</h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          اختر سورة لمتابعة الحفظ والتسميع والاستماع للتلاوة.
        </p>
      </header>
      <SurahBrowser />
    </main>
  );
}