"use client";

import { useState } from "react";
import type { Ayah } from "@/lib/types";
import AyahCard from "./AyahCard";
import AyahDialog from "./AyahDialog";

interface AyahListProps {
  surahId: number;
  surahName: string;
  ayahs: Ayah[];
}

export default function AyahList({ surahId, surahName, ayahs }: AyahListProps) {
  const [activeN, setActiveN] = useState<number | null>(null);

  return (
    <>
      <section aria-label="آيات السورة" className="flex flex-col gap-4">
        {ayahs.map((a) => (
          <AyahCard
            key={a.n}
            surahId={surahId}
            n={a.n}
            text={a.text}
            onOpenTafsir={() => setActiveN(a.n)}
          />
        ))}
      </section>
      <AyahDialog
        surahName={surahName}
        ayahs={ayahs}
        activeN={activeN}
        onClose={() => setActiveN(null)}
      />
    </>
  );
}