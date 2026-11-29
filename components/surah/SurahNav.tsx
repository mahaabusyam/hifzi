import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardCheck } from "lucide-react";
import { getSurah } from "@/lib/surahs";

const LINK =
  "inline-flex min-h-10 items-center gap-1 rounded-control px-3 text-sm font-bold text-primary transition-colors duration-150 hover:bg-surface-low";

export default function SurahNav({ surahId }: { surahId: number }) {
  const prev = getSurah(surahId - 1);
  const next = getSurah(surahId + 1);

  return (
    <nav
      aria-label="التنقل بين السور"
      className="flex flex-wrap items-center justify-between gap-2"
    >
      {prev ? (
        <Link href={`/surahs/${prev.id}`} className={LINK}>
          <ArrowRight size={18} aria-hidden="true" />
          سورة {prev.name}
        </Link>
      ) : (
        <span />
      )}

      <Link
        href={`/quiz?surah=${surahId}`}
        className="inline-flex min-h-10 items-center gap-2 rounded-control bg-primary px-4 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container"
      >
        <ClipboardCheck size={18} aria-hidden="true" />
        اختبر السورة
      </Link>

      {next ? (
        <Link href={`/surahs/${next.id}`} className={LINK}>
          سورة {next.name}
          <ArrowLeft size={18} aria-hidden="true" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}