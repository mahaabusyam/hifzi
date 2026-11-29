"use client";

import { BookOpen, CircleCheck, Headphones } from "lucide-react";
import type { AyahField, AyahKey } from "@/lib/types";
import { useProgress } from "@/store/progress";

interface AyahCardProps {
  surahId: number;
  n: number;
  text: string;
  onOpenTafsir: () => void;
}

const BASE =
  "inline-flex min-h-9 items-center gap-1 rounded-full border px-4 text-xs font-medium transition-colors duration-150 disabled:opacity-60";
const IDLE =
  "border-outline-variant bg-surface-low text-on-surface-variant hover:border-primary";
const MEMORIZED =
  "border-on-success-container/20 bg-success-container text-on-success-container";
const LISTENED =
  "border-on-accent-container/20 bg-accent-container text-on-accent-container";

export default function AyahCard({
  surahId,
  n,
  text,
  onOpenTafsir,
}: AyahCardProps) {
  const key: AyahKey = `${surahId}:${n}`;
  const hydrated = useProgress((s) => s.hydrated);
  const state = useProgress((s) => s.ayahs[key]);
  const toggleAyah = useProgress((s) => s.toggleAyah);
  const setLastOpened = useProgress((s) => s.setLastOpened);

  const memorized = hydrated && !!state?.memorized;
  const listened = hydrated && !!state?.listened;

  function toggle(field: AyahField) {
    toggleAyah(key, field);
    setLastOpened({ surah: surahId, ayah: n });
  }

  return (
    <article
      id={`ayah-${n}`}
      className="scroll-mt-24 flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-lowest p-5 sm:p-6"
    >
      <p className="font-quran text-[28px] leading-[54px] text-balance">
        {text}
        <span className="ms-2 inline-flex size-8 items-center justify-center rounded-full bg-surface-container align-middle font-sans text-xs font-medium text-primary tabular-nums">
          {n}
        </span>
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!hydrated}
            aria-pressed={memorized}
            onClick={() => toggle("memorized")}
            className={`${BASE} ${memorized ? MEMORIZED : IDLE}`}
          >
            <CircleCheck size={18} aria-hidden="true" />
            حفظت
          </button>
          <button
            type="button"
            disabled={!hydrated}
            aria-pressed={listened}
            onClick={() => toggle("listened")}
            className={`${BASE} ${listened ? LISTENED : IDLE}`}
          >
            <Headphones size={18} aria-hidden="true" />
            سمعت
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            onOpenTafsir();
            setLastOpened({ surah: surahId, ayah: n });
          }}
          className="inline-flex min-h-9 items-center gap-1 rounded-control px-3 text-xs font-bold text-primary transition-colors duration-150 hover:bg-secondary-container/40"
        >
          <BookOpen size={18} aria-hidden="true" />
          التفسير
        </button>
      </div>
    </article>
  );
}