"use client";

import { useEffect, useRef } from "react";
import { Library, X } from "lucide-react";
import type { Ayah } from "@/lib/types";

interface AyahDialogProps {
  surahName: string;
  ayahs: Ayah[];
  activeN: number | null;
  onClose: () => void;
}

export default function AyahDialog({
  surahName,
  ayahs,
  activeN,
  onClose,
}: AyahDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const ayah = activeN ? ayahs[activeN - 1] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (ayah && !dialog.open) dialog.showModal();
    if (!ayah && dialog.open) dialog.close();
  }, [ayah]);

  const source = ayah?.tafsirFrom ? ayahs[ayah.tafsirFrom - 1] : ayah;
  let rangeEnd = source?.n ?? 0;
  if (source) {
    for (const a of ayahs) {
      if (a.tafsirFrom === source.n) rangeEnd = a.n;
    }
  }
  const isGrouped = !!source && rangeEnd > source.n;

  return (
    <dialog
      ref={ref}
      aria-labelledby="ayah-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-lg border border-outline-variant bg-surface-lowest p-0 text-on-surface shadow-xl backdrop:bg-on-surface/40"
    >
      {ayah && (
        <>
          <header className="flex items-center justify-between gap-4 border-b border-outline-variant px-6 py-4">
            <div>
              <p className="text-xs font-medium text-primary">
                تفاصيل الآية والتفسير
              </p>
              <h2 id="ayah-dialog-title" className="text-lg font-bold">
                سورة {surahName} — الآية {ayah.n}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="flex size-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="flex max-h-[75vh] flex-col gap-6 overflow-y-auto p-6">
            <div className="rounded-md border border-outline-variant/60 bg-surface-low p-6">
              <p className="text-center font-quran text-[28px] leading-[54px]">
                {ayah.text}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary">
                <Library size={18} aria-hidden="true" />
                <h3 className="font-bold">التفسير الميسّر</h3>
              </div>
              {isGrouped && source && (
                <p className="w-fit rounded-full bg-accent-container px-3 py-1 text-xs font-medium text-on-accent-container">
                  هذا التفسير يشرح الآيات {source.n} إلى {rangeEnd} معاً
                </p>
              )}
              <p className="text-pretty leading-8 text-on-surface-variant">
                {source?.tafsir}
              </p>
            </div>
          </div>

          <footer className="flex justify-end border-t border-outline-variant bg-surface-low px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 rounded-control bg-primary px-6 text-sm font-bold text-on-primary hover:bg-primary-container"
            >
              إغلاق
            </button>
          </footer>
        </>
      )}
    </dialog>
  );
}