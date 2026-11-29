import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import AyahList from "@/components/surah/AyahList";
import SurahProgress from "@/components/surah/SurahProgress";
import { getSurahContent } from "@/lib/quran";
import { getSurah, PLACE_LABEL, surahs } from "@/lib/surahs";
import SurahNav from "@/components/surah/SurahNav";
import SurahPlayer from "@/components/surah/SurahPlayer";

interface PageProps {
  params: Promise<{ id: string }>;
}

function findSurah(raw: string) {
  return /^\d+$/.test(raw) ? getSurah(Number(raw)) : undefined;
}

export function generateStaticParams() {
  return surahs.map((s) => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const surah = findSurah(id);
  if (!surah) return { title: "السورة غير موجودة" };
  return {
    title: `سورة ${surah.name}`,
    description: `قراءة سورة ${surah.name} (${surah.ayahCount} آية) مع التفسير الميسّر ومتابعة الحفظ`,
  };
}

export default function SurahPage({ params }: PageProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <Link
        href="/surahs"
        className="inline-flex w-fit items-center gap-1 text-sm font-bold text-primary hover:underline"
      >
        <ArrowRight size={18} aria-hidden="true" />
        فهرس السور
      </Link>
      <Suspense fallback={<SurahSkeleton />}>
        <SurahDetails params={params} />
      </Suspense>
    </main>
  );
}

async function SurahDetails({ params }: PageProps) {
  const { id } = await params;
  const surah = findSurah(id);
  if (!surah) notFound();

  const needsBasmala = surah.id !== 1 && surah.id !== 9;
  const [content, fatiha] = await Promise.all([
    getSurahContent(surah.id),
    needsBasmala ? getSurahContent(1) : null,
  ]);
  const basmala = fatiha?.ayahs[0].text;

  return (
    <>
      <header className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-lowest p-6">
        <div>
          <p className="text-xs font-medium text-primary">
            {PLACE_LABEL[surah.place]} • {surah.ayahCount} آية
          </p>
          <h1 className="text-2xl font-bold sm:text-3xl">سورة {surah.name}</h1>
        </div>
        <SurahProgress surahId={surah.id} total={surah.ayahCount} />
        <p className="text-sm text-on-surface-variant">
          بدّل حالة كل آية عبر زرّي «حفظت» و«سمعت».
        </p>
      </header>
       <SurahNav surahId={surah.id} />
       <SurahPlayer key={surah.id} surahId={surah.id} />

      {basmala && (
        <p className="py-2 text-center font-quran text-[28px] leading-[54px] text-primary">
          {basmala}
        </p>
      )}

      <AyahList   surahId={surah.id}   surahName={surah.name}   ayahs={content.ayahs} />
       <SurahNav surahId={surah.id} />
    </>
  );
}

function SurahSkeleton() {
  return (
    <div aria-hidden="true" className="flex animate-pulse flex-col gap-4">
      <div className="h-40 rounded-md bg-surface-container" />
      <div className="h-28 rounded-md bg-surface-container" />
      <div className="h-28 rounded-md bg-surface-container" />
    </div>
  );
}