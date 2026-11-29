"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { normalizeArabic } from "@/lib/arabic";
import { countBySurah, toPercent } from "@/lib/progress";
import { surahs } from "@/lib/surahs";
import { useProgress } from "@/store/progress";
import SurahCard from "./SurahCard";

type Filter = "all" | "in-progress" | "completed" | "not-started";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "الكل" },
  { value: "in-progress", label: "قيد الحفظ" },
  { value: "completed", label: "مكتملة" },
  { value: "not-started", label: "لم تبدأ" },
];

const searchable = surahs.map((surah) => ({
  surah,
  name: normalizeArabic(surah.name),
}));

function normalizeQuery(raw: string): string {
  return normalizeArabic(raw).replace(/^سوره\s*/, "");
}

function getStatus(percent: number): Exclude<Filter, "all"> {
  if (percent === 100) return "completed";
  if (percent > 0) return "in-progress";
  return "not-started";
}

export default function SurahBrowser() {
  const hydrated = useProgress((s) => s.hydrated);
  const ayahs = useProgress((s) => s.ayahs);
  const reviewSurah = useProgress((s) => s.reviewSurah);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const memorizedBySurah = useMemo(
    () => countBySurah(ayahs, "memorized"),
    [ayahs],
  );

  const visible = useMemo(() => {
    const q = normalizeQuery(query);
    return searchable
      .filter(({ surah, name }) => {
        if (q && !name.includes(q) && String(surah.id) !== q) return false;
        if (filter === "all") return true;
        const percent = toPercent(
          memorizedBySurah[surah.id] ?? 0,
          surah.ayahCount,
        );
        return getStatus(percent) === filter;
      })
      .map(({ surah }) => surah);
  }, [query, filter, memorizedBySurah]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 rounded-md border border-outline-variant bg-surface-lowest p-4 md:flex-row md:items-center">
        <label className="relative flex max-w-md flex-1 items-center">
          <span className="sr-only">ابحث باسم السورة أو رقمها</span>
          <Search
            size={20}
            className="pointer-events-none absolute start-3 text-outline"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم السورة أو رقمها..."
            className="min-h-10 w-full rounded-control border border-outline-variant bg-surface-low ps-10 pe-4 placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </label>

        <div
          role="group"
          aria-label="تصفية السور"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTERS.map(({ value, label }) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={`min-h-9 rounded-full px-4 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface-low text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {!hydrated ? (
        <div
          aria-hidden="true"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-md border border-outline-variant bg-surface-lowest"
            />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-md border border-outline-variant bg-surface-lowest p-8 text-center">
          <SearchX size={36} className="text-outline" aria-hidden="true" />
          <p className="font-bold">لم يتم العثور على سور مطابقة</p>
          <p className="text-sm text-on-surface-variant">
            جرّب البحث بكلمة أخرى أو غيّر التصفية.
          </p>
        </div>
      ) : (
        <>
          <p
            aria-live="polite"
            className="text-xs font-medium text-on-surface-variant tabular-nums"
          >
            {visible.length} سورة
          </p>
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((surah) => (
              <SurahCard
                key={surah.id}
                surah={surah}
                memorized={memorizedBySurah[surah.id] ?? 0}
                isToday={surah.id === reviewSurah}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}